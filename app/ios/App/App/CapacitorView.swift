import SwiftUI
import Capacitor
import WebKit
import AuthenticationServices

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        GardenBridgeViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}

/* Registers the app's own plugins (no extra package needed). */
class GardenBridgeViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(AppleLoginPlugin())
        /* Edge to edge: tells the page (before it loads) to lay itself out for the full screen. */
        webView?.scrollView.contentInsetAdjustmentBehavior = .never
        webView?.configuration.userContentController.addUserScript(
            WKUserScript(source: "window.__gardenEdge=1", injectionTime: .atDocumentStart, forMainFrameOnly: true))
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
