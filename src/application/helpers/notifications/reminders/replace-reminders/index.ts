import notifee, {
  AlarmType,
  AndroidImportance,
  RepeatFrequency,
  TriggerType,
} from "@notifee/react-native"
import { addDays, isAfter, isFuture, subDays } from "date-fns"
import { Platform } from "react-native"
import type { Reminder } from "@/application/contracts/reminder"
import { ReplaceRemindersInput } from "@/application/contracts/reminders"
import { canScheduleReminders } from "@/application/helpers/notifications/can-schedule-reminders"
import {
  DAILY_REMINDER_SCHEDULED_DAYS,
  REMINDER_CHANNEL,
} from "@/infrastructure/constants/notifications/reminders"
import type { NotificationData } from "@/infrastructure/notifications/schemas/notification"
import { cancelReminders } from "./cancel-reminders"

interface ReminderTrigger {
  id: string
  scheduledAt: Date
  repeatFrequency?: RepeatFrequency
}

// iOS repeating triggers match only the time of day, so a first occurrence pushed to tomorrow would still fire today.
// There the skipped slot falls back to one-shot triggers, and the next sync restores the repeating one.
function toTriggers(reminder: Reminder): ReminderTrigger[] {
  if (!reminder.repeatsDaily) {
    return [reminder]
  }

  const isDelayedStart = isAfter(subDays(reminder.scheduledAt, 1), new Date())

  if (Platform.OS === "android" || !isDelayedStart) {
    return [{ ...reminder, repeatFrequency: RepeatFrequency.DAILY }]
  }

  return Array.from({ length: DAILY_REMINDER_SCHEDULED_DAYS }, (_, day) => {
    return {
      id: `${reminder.id}-${day}`,
      scheduledAt: addDays(reminder.scheduledAt, day),
    }
  })
}

export async function replaceReminders({
  kind,
  reminders,
}: ReplaceRemindersInput) {
  await cancelReminders(kind)

  const upcomingReminders = reminders.filter(reminder => {
    return isFuture(reminder.scheduledAt)
  })

  if (upcomingReminders.length === 0 || !(await canScheduleReminders())) {
    return
  }

  const channelId = await notifee.createChannel({
    ...REMINDER_CHANNEL,
    sound: "default",
    importance: AndroidImportance.HIGH,
  })

  await Promise.all(
    upcomingReminders.flatMap(reminder => {
      return toTriggers(reminder).map(trigger => {
        return notifee.createTriggerNotification(
          {
            id: trigger.id,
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
            timestamp: trigger.scheduledAt.getTime(),
            // Android repeats every 24 h, so a DST change shifts it by 1 h until the next foreground sync; iOS keeps the wall-clock time.
            repeatFrequency: trigger.repeatFrequency,
            // Inexact but allowed in Doze, and needs no SCHEDULE_EXACT_ALARM (Android reserves exact alarms for alarm and calendar apps).
            alarmManager: { type: AlarmType.SET_AND_ALLOW_WHILE_IDLE },
          },
        )
      })
    }),
  )
}
