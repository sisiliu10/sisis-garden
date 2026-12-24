import SwiftUI
import Capacitor

@main
struct CapacitorApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            ZStack {
                /* The bars above and below the game (clock, Dynamic Island, home bar) stay ink-coloured;
                   the game itself sits inside the safe area so nothing hides behind them. */
                Color(red: 42 / 255, green: 36 / 255, blue: 48 / 255).ignoresSafeArea()
                CapacitorView()
            }
                .onOpenURL { url in
                    SceneDelegateProxy.shared.handle(openURL: url)
                }
                .onContinueUserActivity(NSUserActivityTypeBrowsingWeb) { activity in
                    SceneDelegateProxy.shared.handle(userActivity: activity)
                }
        }
    }
}
