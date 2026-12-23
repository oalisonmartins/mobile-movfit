import notifee from "@notifee/react-native"
import { useEffect } from "react"
import { AppState } from "react-native"
import { notificationController } from "@/application/controllers/notification-controller"
import { showNotificationError } from "@/presentation/hooks/notifications/use-notification-events/show-notification-error"
import { openInitialNotification } from "./open-initial-notification"
import { openNotificationRoute } from "./open-notification-route"

export function useNotificationEvents() {
  useEffect(() => {
    async function syncNotifications() {
      try {
        await notificationController.syncDisplayedNotifications()
      } catch {
        showNotificationError()
      }
    }

    async function initializeNotifications() {
      try {
        await openInitialNotification()
        await notificationController.syncDisplayedNotifications()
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
