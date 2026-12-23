import type { Notification } from "@notifee/react-native"
import {
  REST_TIMER_DONE_ID,
  REST_TIMER_PROGRESS_ID,
} from "@/application/constants/notifications/rest-timer"

export function isRestTimerNotification(
  notification: Notification | undefined,
) {
  if (
    notification?.id === REST_TIMER_DONE_ID ||
    notification?.id === REST_TIMER_PROGRESS_ID
  ) {
    return true
  }

  return false
}
