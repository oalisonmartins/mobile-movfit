import notifee, { AndroidImportance, TriggerType } from "@notifee/react-native"
import { isFuture } from "date-fns"
import {
  REMINDER_CHANNEL,
  REMINDER_ID_PREFIXES,
} from "@/constants/notifications/reminders"
import type { NotificationData } from "@/schemas/notification"
import type { Reminder, ReminderKind } from "@/types/reminder"
import { hasNotificationPermission } from "../has-notification-permission"

export interface ReplaceRemindersInput {
  kind: ReminderKind
  reminders: Reminder[]
}

const cancelReminders = async (kind: ReminderKind) => {
  const notificationIds = await notifee.getTriggerNotificationIds()

  await notifee.cancelTriggerNotifications(
    notificationIds.filter(notificationId =>
      notificationId.startsWith(REMINDER_ID_PREFIXES[kind]),
    ),
  )
}

export const replaceReminders = async ({
  kind,
  reminders,
}: ReplaceRemindersInput) => {
  await cancelReminders(kind)

  const upcomingReminders = reminders.filter(reminder =>
    isFuture(reminder.scheduledAt),
  )

  if (upcomingReminders.length === 0 || !(await hasNotificationPermission())) {
    return
  }

  const channelId = await notifee.createChannel({
    ...REMINDER_CHANNEL,
    sound: "default",
    importance: AndroidImportance.HIGH,
  })

  await Promise.all(
    upcomingReminders.map(reminder =>
      notifee.createTriggerNotification(
        {
          id: reminder.id,
          title: reminder.title,
          body: reminder.body,
          data: {
            type: reminder.type,
          } satisfies NotificationData,
          android: {
            channelId,
            pressAction: { id: "default" },
          },
        },
        {
          type: TriggerType.TIMESTAMP,
          timestamp: reminder.scheduledAt.getTime(),
        },
      ),
    ),
  )
}
