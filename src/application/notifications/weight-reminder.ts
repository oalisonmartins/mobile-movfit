import notifee, {
  AlarmType,
  AndroidImportance,
  TriggerType,
} from "@notifee/react-native"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { canScheduleReminders } from "@/application/helpers/notifications/can-schedule-reminders"
import { getWeightReminderOccurrences } from "@/application/helpers/progress/get-weight-reminder-occurrences"
import type { WeightReminderSettings } from "@/application/types/stores/weight-reminder"
import {
  WEIGHT_REMINDER_CHANNEL,
  WEIGHT_REMINDER_ID_PREFIX,
  WEIGHT_REMINDER_SCHEDULED_COUNT,
} from "@/infrastructure/constants/notifications/weight-reminder"
import type { NotificationData } from "@/infrastructure/notifications/schemas/notification"

interface ScheduleWeightRemindersInput {
  settings: WeightReminderSettings
  timezone?: string
}

async function cancelNow() {
  const notificationIds = await notifee.getTriggerNotificationIds()

  await notifee.cancelTriggerNotifications(
    notificationIds.filter(notificationId => {
      return notificationId.startsWith(WEIGHT_REMINDER_ID_PREFIX)
    }),
  )
}

async function schedule({ settings, timezone }: ScheduleWeightRemindersInput) {
  await cancelNow()

  if (!settings.isEnabled || !(await canScheduleReminders())) {
    return
  }

  const channelId = await notifee.createChannel({
    ...WEIGHT_REMINDER_CHANNEL,
    sound: "default",
    importance: AndroidImportance.HIGH,
  })

  const occurrences = getWeightReminderOccurrences({
    weekDay: settings.weekDay,
    startsOn: settings.startsOn,
    count: WEIGHT_REMINDER_SCHEDULED_COUNT,
    from: nowInTimezone(timezone),
  })

  await Promise.all(
    occurrences.map((occurrence, position) => {
      return notifee.createTriggerNotification(
        {
          id: `${WEIGHT_REMINDER_ID_PREFIX}${position}`,
          title: "Está na hora de atualizar seu peso!",
          body: "Nos informe seu peso agora para acompanhar sua evolução.",
          data: {
            type: "weight",
          } satisfies NotificationData,
          android: {
            channelId,
            pressAction: { id: "default" },
          },
        },
        {
          type: TriggerType.TIMESTAMP,
          timestamp: occurrence.getTime(),
          // Inexact but allowed in Doze, without SCHEDULE_EXACT_ALARM.
          alarmManager: { type: AlarmType.SET_AND_ALLOW_WHILE_IDLE },
        },
      )
    }),
  )
}

let lastSync: Promise<void> = Promise.resolve()

// Every change waits for the previous one, so a cancel never runs before a schedule still in flight.
function enqueue(run: () => Promise<void>) {
  lastSync = Promise.allSettled([lastSync]).then(run)

  return lastSync
}

function sync(input: ScheduleWeightRemindersInput) {
  return enqueue(() => {
    return schedule(input)
  })
}

function cancel() {
  return enqueue(cancelNow)
}

export const weightReminderScheduler = {
  sync,
  cancel,
}
