import notifee from "@notifee/react-native"
import { REMINDER_ID_PREFIXES } from "@/constants/notifications/reminders"
import { ReminderKind } from "@/domain/types/reminder"

export const cancelReminders = async (kind: ReminderKind) => {
  const notificationIds = await notifee.getTriggerNotificationIds()

  await notifee.cancelTriggerNotifications(
    notificationIds.filter(notificationId =>
      notificationId.startsWith(REMINDER_ID_PREFIXES[kind]),
    ),
  )
}
