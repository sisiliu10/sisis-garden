import SwiftUI
import Capacitor
import AuthenticationServices
import UserNotifications
import GameKit

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        GardenBridgeViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}

/* Registers the app's own plugins (no extra package needed). */
class GardenBridgeViewController: CAPBridgeViewController {
    /* the login link from the email (Universal Link, Sisi 27 Dec 2026: it opened the browser): the page itself
       finishes the sign-in from ?token_hash=... (bridge.js). Only links to the game's own site. */
    static weak var current: GardenBridgeViewController?
    static var waiting: URL?
    static func open(_ url: URL) {
        guard url.host == "garden.sisi-liu.de", var c = URLComponents(url: url, resolvingAgainstBaseURL: false) else { return }
        var q = c.queryItems ?? []
        if !q.contains(where: { $0.name == "app" }) { q.append(URLQueryItem(name: "app", value: "ios")) }
        c.queryItems = q
        guard let to = c.url else { return }
        if let vc = current, let wv = vc.webView { wv.load(URLRequest(url: to)) } else { waiting = to }
    }

    override func capacitorDidLoad() {
        GardenBridgeViewController.current = self
        if let to = GardenBridgeViewController.waiting {
            GardenBridgeViewController.waiting = nil
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { [weak self] in self?.webView?.load(URLRequest(url: to)) }
        }
        bridge?.registerPluginInstance(AppleLoginPlugin())
        bridge?.registerPluginInstance(GardenPushPlugin())
        bridge?.registerPluginInstance(GameCenterPlugin())
    }
}

/* Sign in with Apple: the web page asks for it, gets Apple's identity token back
   and hands it to Supabase (signInWithIdToken). The nonce comes in already hashed. */
@objc(AppleLoginPlugin)
public class AppleLoginPlugin: CAPPlugin, CAPBridgedPlugin, ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    public let identifier = "AppleLoginPlugin"
    public let jsName = "AppleLogin"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "signIn", returnType: CAPPluginReturnPromise)
    ]
    private var pending: CAPPluginCall?

    @objc public func signIn(_ call: CAPPluginCall) {
        pending = call
        DispatchQueue.main.async {
            let req = ASAuthorizationAppleIDProvider().createRequest()
            req.requestedScopes = [.fullName, .email]
            if let n = call.getString("nonce") { req.nonce = n }
            let ctl = ASAuthorizationController(authorizationRequests: [req])
            ctl.delegate = self
            ctl.presentationContextProvider = self
            ctl.performRequests()
        }
    }

    public func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
        return bridge?.viewController?.view.window ?? ASPresentationAnchor()
    }

    public func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        guard let call = pending else { return }
        pending = nil
        guard let cred = authorization.credential as? ASAuthorizationAppleIDCredential,
              let data = cred.identityToken, let token = String(data: data, encoding: .utf8) else {
            call.reject("no token"); return
        }
        call.resolve(["token": token, "givenName": cred.fullName?.givenName ?? ""])
    }

    public func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        guard let call = pending else { return }
        pending = nil
        let canceled = (error as? ASAuthorizationError)?.code == .canceled
        call.reject(canceled ? "canceled" : error.localizedDescription, canceled ? "canceled" : "failed")
    }
}

/* Notifications (Sisi, 27 Dec 2026: "ja pls enable"). ask: the system question, then the device token for letters
   from friends (sent by the agents edge function through Apple). later/clear: a note on this phone only, for
   ripe crops; nothing leaves the device for those. While the game is open nothing pops up. */
@objc(GardenPushPlugin)
public class GardenPushPlugin: CAPPlugin, CAPBridgedPlugin, UNUserNotificationCenterDelegate {
    public let identifier = "GardenPushPlugin"
    public let jsName = "GardenPush"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "state", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "ask", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "later", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "clear", returnType: CAPPluginReturnPromise)
    ]
    static var token: String?
    static var waiting: [CAPPluginCall] = []

    /* AppDelegate hands the token or the failure here */
    static func got(_ t: String?, _ err: String?) {
        DispatchQueue.main.async {
            if let t = t { token = t }
            let w = waiting; waiting = []
            for c in w { if let t = t { c.resolve(["granted": true, "token": t]) } else { c.resolve(["granted": true, "error": err ?? "failed"]) } }
        }
    }

    override public func load() {
        UNUserNotificationCenter.current().delegate = self
    }

    private func register(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            GardenPushPlugin.waiting.append(call)
            UIApplication.shared.registerForRemoteNotifications()
        }
    }

    /* granted, denied or ask (never asked yet); when granted also the token */
    @objc func state(_ call: CAPPluginCall) {
        UNUserNotificationCenter.current().getNotificationSettings { st in
            switch st.authorizationStatus {
            case .authorized, .provisional, .ephemeral: self.register(call)
            case .denied: call.resolve(["granted": false, "denied": true])
            default: call.resolve(["granted": false, "ask": true])
            }
        }
    }

    @objc func ask(_ call: CAPPluginCall) {
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { ok, _ in
            if ok { self.register(call) } else { call.resolve(["granted": false, "denied": true]) }
        }
    }

    @objc func later(_ call: CAPPluginCall) {
        let id = call.getString("id") ?? "garden"
        let secs = max(60.0, call.getDouble("in") ?? 0)
        let c = UNMutableNotificationContent()
        c.title = call.getString("title") ?? ""
        c.body = call.getString("body") ?? ""
        c.sound = .default
        let req = UNNotificationRequest(identifier: id, content: c, trigger: UNTimeIntervalNotificationTrigger(timeInterval: secs, repeats: false))
        UNUserNotificationCenter.current().add(req) { e in if let e = e { call.reject(e.localizedDescription) } else { call.resolve() } }
    }

    @objc func clear(_ call: CAPPluginCall) {
        let id = call.getString("id") ?? "garden"
        UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: [id])
        UNUserNotificationCenter.current().removeDeliveredNotifications(withIdentifiers: [id])
        DispatchQueue.main.async { UIApplication.shared.applicationIconBadgeNumber = 0 }
        call.resolve()
    }

    /* the game is open: show nothing, the garden itself shows the letter or the crop */
    public func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification, withCompletionHandler done: @escaping (UNNotificationPresentationOptions) -> Void) {
        done([])
    }

    public func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler done: @escaping () -> Void) {
        done()
    }
}

/* Game Center (Sisi, 27 Dec 2026: "Ja mach das"): sign-in at the start (Apple shows its own banner or sheet), best scores
   to leaderboards, achievements once reached, and Apple's own Game Center screen. Ids in src/game/12-gc.js. */
@objc(GameCenterPlugin)
public class GameCenterPlugin: CAPPlugin, CAPBridgedPlugin, GKGameCenterControllerDelegate {
    public let identifier = "GameCenterPlugin"
    public let jsName = "GameCenter"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "auth", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "score", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "achieve", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "show", returnType: CAPPluginReturnPromise)
    ]
    private var answered = false

    @objc func auth(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if GKLocalPlayer.local.isAuthenticated { call.resolve(["ok": true]); return }
            self.answered = false
            GKLocalPlayer.local.authenticateHandler = { vc, err in
                if let vc = vc { self.bridge?.viewController?.present(vc, animated: true); return }
                if self.answered { return }
                self.answered = true
                call.resolve(["ok": GKLocalPlayer.local.isAuthenticated, "error": err?.localizedDescription ?? ""])
            }
        }
    }

    @objc func score(_ call: CAPPluginCall) {
        guard GKLocalPlayer.local.isAuthenticated, let id = call.getString("id") else { call.resolve(["ok": false]); return }
        let v = call.getInt("value") ?? 0
        GKLeaderboard.submitScore(v, context: 0, player: GKLocalPlayer.local, leaderboardIDs: [id]) { e in
            call.resolve(["ok": e == nil])
        }
    }

    @objc func achieve(_ call: CAPPluginCall) {
        guard GKLocalPlayer.local.isAuthenticated, let id = call.getString("id") else { call.resolve(["ok": false]); return }
        let a = GKAchievement(identifier: id)
        a.percentComplete = 100
        a.showsCompletionBanner = true
        GKAchievement.report([a]) { e in call.resolve(["ok": e == nil]) }
    }

    @objc func show(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard GKLocalPlayer.local.isAuthenticated else { call.resolve(["ok": false]); return }
            let state: GKGameCenterViewControllerState = call.getString("tab") == "achievements" ? .achievements : .leaderboards
            let vc = GKGameCenterViewController(state: state)
            vc.gameCenterDelegate = self
            self.bridge?.viewController?.present(vc, animated: true)
            call.resolve(["ok": true])
        }
    }

    public func gameCenterViewControllerDidFinish(_ vc: GKGameCenterViewController) {
        vc.dismiss(animated: true)
    }
}
