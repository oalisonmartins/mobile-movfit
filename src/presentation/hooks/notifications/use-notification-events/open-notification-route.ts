import { Event, EventType } from "@notifee/react-native"
import { router } from "expo-router"
import { notificationController } from "@/application/controllers/notification-controller"
import { shouldOpenWorkoutSessionAfterRestTimerEvent } from "@/application/helpers/notifications/rest-timer/should-open-workout-session-after-rest-timer-event"
import { NOTIFICATION_ROUTES } from "@/presentation/constants/notifications/routes"

const PRESS_EVENT_TYPES = [EventType.PRESS, EventType.ACTION_PRESS]

export async function openNotificationRoute(event: Event) {
  if (await notificationController.handleRestTimerEvent(event)) {
    if (shouldOpenWorkoutSessionAfterRestTimerEvent(event)) {
      router.navigate("/workout/execute")
    }
    return
  }

  const receivedNotification =
    await notificationController.handleNotificationEvent(event)

  if (receivedNotification && PRESS_EVENT_TYPES.includes(event.type)) {
    router.navigate(NOTIFICATION_ROUTES[receivedNotification.type])
  }
}
