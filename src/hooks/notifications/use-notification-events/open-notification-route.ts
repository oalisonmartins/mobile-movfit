import { Event, EventType } from "@notifee/react-native"
import { router } from "expo-router"
import { NOTIFICATION_ROUTES } from "@/constants/notifications/inbox"
import { handleNotificationEvent } from "@/utils/notifications/handle-notification-event"
import { handleRestTimerEvent } from "@/utils/notifications/rest-timer/handle-rest-timer-event"
import { shouldOpenWorkoutSessionAfterRestTimerEvent } from "@/utils/notifications/rest-timer/should-open-workout-session-after-rest-timer-event"

const PRESS_EVENT_TYPES = [EventType.PRESS, EventType.ACTION_PRESS]

export const openNotificationRoute = async (event: Event) => {
  if (await handleRestTimerEvent(event)) {
    if (shouldOpenWorkoutSessionAfterRestTimerEvent(event)) {
      router.navigate("/workout/execute")
    }
    return
  }

  const receivedNotification = await handleNotificationEvent(event)

  if (receivedNotification && PRESS_EVENT_TYPES.includes(event.type)) {
    router.navigate(NOTIFICATION_ROUTES[receivedNotification.type])
  }
}
