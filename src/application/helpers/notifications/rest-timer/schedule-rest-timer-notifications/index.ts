import { cancelRestTimerNotifications } from "@/application/helpers/notifications/rest-timer/cancel-rest-timer-notifications"
import { hasNotificationPermission } from "@/infrastructure/helpers/notifications/has-notification-permission"
import { scheduleDoneNotification } from "./schedule-done-notification"
import { showProgressNotification } from "./show-progress-notification"

export async function scheduleRestTimerNotifications(endsAt: number) {
  await cancelRestTimerNotifications()

  if (endsAt <= Date.now() || !(await hasNotificationPermission())) {
    return
  }

  await showProgressNotification(endsAt)
  await scheduleDoneNotification(endsAt)
}
