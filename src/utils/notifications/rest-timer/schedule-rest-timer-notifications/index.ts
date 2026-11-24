import { hasNotificationPermission } from "../../has-notification-permission"
import { cancelRestTimerNotifications } from "../cancel-rest-timer-notifications"
import { scheduleDoneNotification } from "./schedule-done-notification"
import { showProgressNotification } from "./show-progress-notification"

export const scheduleRestTimerNotifications = async (endsAt: number) => {
  await cancelRestTimerNotifications()

  if (endsAt <= Date.now() || !(await hasNotificationPermission())) {
    return
  }

  await showProgressNotification(endsAt)
  await scheduleDoneNotification(endsAt)
}
