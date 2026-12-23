import notifee from "@notifee/react-native"
import { REMINDER_ID_PREFIXES } from "@/application/constants/notifications/reminders"
import { ReminderKind } from "@/application/contracts/reminder"

export async function cancelReminders(kind: ReminderKind) {
  const notificationIds = await notifee.getTriggerNotificationIds()

  await notifee.cancelTriggerNotifications(
    notificationIds.filter(notificationId => {
      return notificationId.startsWith(REMINDER_ID_PREFIXES[kind])
    }),
  )
}
