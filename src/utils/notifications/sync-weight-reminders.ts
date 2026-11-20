import notifee, {
  AndroidImportance,
  RepeatFrequency,
  TriggerType,
} from "@notifee/react-native"
import {
  WEIGHT_REMINDER_CHANNEL,
  WEIGHT_REMINDER_ID_PREFIX,
} from "@/constants/notifications"
import { NotificationData } from "@/schemas/notification"
import { ReminderConfig } from "@/stores/weight-reminder"
import { getNextWeekDayOccurrence } from "@/utils/dates/get-next-week-day-occurrence"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { hasNotificationPermission } from "./has-notification-permission"

const cancelWeightReminders = async () => {
  const notificationIds = await notifee.getTriggerNotificationIds()

  await notifee.cancelTriggerNotifications(
    notificationIds.filter(notificationId =>
      notificationId.startsWith(WEIGHT_REMINDER_ID_PREFIX),
    ),
  )
}

interface SyncWeightRemindersInput {
  config: ReminderConfig
  timezone?: string
}

const scheduleWeightReminders = async ({
  config,
  timezone,
}: SyncWeightRemindersInput) => {
  const { isAllowed, allowedWeekDays, allowedTimeInSeconds } = config

  await cancelWeightReminders()

  if (
    !isAllowed ||
    allowedWeekDays.length === 0 ||
    !(await hasNotificationPermission())
  )
    return

  const channelId = await notifee.createChannel({
    ...WEIGHT_REMINDER_CHANNEL,
    importance: AndroidImportance.HIGH,
  })
  const now = nowInTimezone(timezone)

  await Promise.all(
    allowedWeekDays.map(weekDay =>
      notifee.createTriggerNotification(
        {
          id: `${WEIGHT_REMINDER_ID_PREFIX}${weekDay}`,
          title: "Está na hora de atualizar seu peso!",
          body: "Nos informe seu peso agora para acompanhar sua evolução.",
          data: { type: "weight" } satisfies NotificationData,
          android: { channelId, pressAction: { id: "default" } },
        },
        {
          type: TriggerType.TIMESTAMP,
          timestamp: getNextWeekDayOccurrence({
            weekDay,
            timeInSeconds: allowedTimeInSeconds,
            from: now,
          }).getTime(),
          repeatFrequency: RepeatFrequency.WEEKLY,
        },
      ),
    ),
  )
}

const scheduleAfterPreviousSync = async (
  previousSync: Promise<void>,
  input: SyncWeightRemindersInput,
) => {
  await Promise.allSettled([previousSync])
  await scheduleWeightReminders(input)
}

let lastSync: Promise<void> = Promise.resolve()

export const syncWeightReminders = (input: SyncWeightRemindersInput) => {
  lastSync = scheduleAfterPreviousSync(lastSync, input)

  return lastSync
}
