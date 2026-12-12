import notifee from "@notifee/react-native"
import { useEffect } from "react"
import { AppState } from "react-native"
import { showNotificationError } from "@/presentation/hooks/notifications/use-notification-events/show-notification-error"
import { syncDisplayedNotifications } from "@/utils/notifications/sync-displayed-notifications"
import { openInitialNotification } from "./open-initial-notification"
import { openNotificationRoute } from "./open-notification-route"

export const useNotificationEvents = () => {
  useEffect(() => {
    const syncNotifications = async () => {
      try {
        await syncDisplayedNotifications()
      } catch {
        showNotificationError()
      }
    }

    const initializeNotifications = async () => {
      try {
        await openInitialNotification()
        await syncDisplayedNotifications()
      } catch {
        showNotificationError()
      }
    }

    initializeNotifications()

    const appStateSubscription = AppState.addEventListener(
      "change",
      appState => {
        if (appState === "active") {
          syncNotifications()
        }
      },
    )

    const unsubscribeForegroundEvents = notifee.onForegroundEvent(
      async event => {
        try {
          await openNotificationRoute(event)
        } catch {
          showNotificationError()
        }
      },
    )

    return () => {
      appStateSubscription.remove()
      unsubscribeForegroundEvents()
    }
  }, [])
}
