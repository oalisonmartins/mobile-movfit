import notifee, { AndroidImportance, TriggerType } from "@notifee/react-native"
import { isFuture } from "date-fns"
import { REMINDER_CHANNEL } from "@/constants/notifications/reminders"
import type { NotificationData } from "@/schemas/notification"
import { hasNotificationPermission } from "../../has-notification-permission"
import { cancelReminders } from "./cancel-reminders"
import { ReplaceRemindersInput } from "./types"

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
