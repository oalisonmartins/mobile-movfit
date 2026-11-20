import notifee, { Event, EventType } from "@notifee/react-native"
import { router } from "expo-router"
import { useEffect } from "react"
import { AppState } from "react-native"
import { toast } from "sonner-native"
import { NOTIFICATION_ROUTES } from "@/constants/notifications"
import { handleNotificationEvent } from "@/utils/notifications/handle-notification-event"
import {
  handleRestTimerEvent,
  shouldOpenSessionAfterRestTimerEvent,
} from "@/utils/notifications/rest-timer/handle-rest-timer-event"
import { syncDisplayedNotifications } from "@/utils/notifications/sync-displayed-notifications"

const PRESS_EVENT_TYPES = [EventType.PRESS, EventType.ACTION_PRESS]

const openNotificationRoute = async (event: Event) => {
  if (await handleRestTimerEvent(event)) {
    if (shouldOpenSessionAfterRestTimerEvent(event))
      router.navigate("/workout/execute")

    return
  }

  const receivedNotification = await handleNotificationEvent(event)

  if (receivedNotification && PRESS_EVENT_TYPES.includes(event.type)) {
    router.navigate(NOTIFICATION_ROUTES[receivedNotification.type])
  }
}

const openInitialNotification = async () => {
  const initialNotification = await notifee.getInitialNotification()

  if (!initialNotification) return

  await openNotificationRoute({
    type: EventType.PRESS,
    detail: initialNotification,
  })
}

const showNotificationsError = () => {
  toast.error("Não foi possível atualizar suas notificações")
}

export const useNotificationEvents = () => {
  useEffect(() => {
    const syncNotifications = async () => {
      try {
        await syncDisplayedNotifications()
      } catch {
        showNotificationsError()
      }
    }

    const initializeNotifications = async () => {
      try {
        await openInitialNotification()
        await syncDisplayedNotifications()
      } catch {
        showNotificationsError()
      }
    }

    initializeNotifications()

    const appStateSubscription = AppState.addEventListener(
      "change",
      appState => {
        if (appState === "active") syncNotifications()
      },
    )

    const unsubscribeForegroundEvents = notifee.onForegroundEvent(
      async event => {
        try {
          await openNotificationRoute(event)
        } catch {
          showNotificationsError()
        }
      },
    )

    return () => {
      appStateSubscription.remove()
      unsubscribeForegroundEvents()
    }
  }, [])
}
