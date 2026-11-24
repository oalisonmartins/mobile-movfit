import notifee from "@notifee/react-native"
import {
  REST_TIMER_DONE_ID,
  REST_TIMER_PROGRESS_ID,
} from "@/constants/notifications/rest-timer"

export const cancelRestTimerNotifications = async () => {
  await Promise.all([
    notifee.cancelNotification(REST_TIMER_DONE_ID),
    notifee.cancelNotification(REST_TIMER_PROGRESS_ID),
  ])
}
