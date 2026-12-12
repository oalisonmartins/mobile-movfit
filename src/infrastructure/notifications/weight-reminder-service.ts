import notifee, {
  AlarmType,
  AndroidImportance,
  TriggerType,
} from "@notifee/react-native"
import {
  WEIGHT_REMINDER_CHANNEL,
  WEIGHT_REMINDER_ID_PREFIX,
  WEIGHT_REMINDER_SCHEDULED_COUNT,
} from "@/constants/notifications/weight-reminder"
import type { NotificationData } from "@/infrastructure/notifications/schemas/notification"
import type { WeightReminderSettings } from "@/presentation/stores/weight-reminder/types"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { canScheduleReminders } from "@/utils/notifications/can-schedule-reminders"
import { getWeightReminderOccurrences } from "@/utils/progress/get-weight-reminder-occurrences"

interface ScheduleWeightRemindersInput {
  settings: WeightReminderSettings
  timezone?: string
}

const cancelNow = async () => {
  const notificationIds = await notifee.getTriggerNotificationIds()

  await notifee.cancelTriggerNotifications(
    notificationIds.filter(notificationId =>
      notificationId.startsWith(WEIGHT_REMINDER_ID_PREFIX),
    ),
  )
}

const schedule = async ({
  settings,
  timezone,
}: ScheduleWeightRemindersInput) => {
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
    occurrences.map((occurrence, position) =>
      notifee.createTriggerNotification(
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
      ),
    ),
  )
}

let lastSync: Promise<void> = Promise.resolve()

// Every change waits for the previous one, so a cancel never runs before a schedule still in flight.
const enqueue = (run: () => Promise<void>) => {
  lastSync = Promise.allSettled([lastSync]).then(run)

  return lastSync
}

const sync = (input: ScheduleWeightRemindersInput) =>
  enqueue(() => schedule(input))

const cancel = () => enqueue(cancelNow)

export const weightReminderService = {
  sync,
  cancel,
}
