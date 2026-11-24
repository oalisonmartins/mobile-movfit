import notifee, { AndroidImportance, TriggerType } from "@notifee/react-native"
import {
  WEIGHT_REMINDER_CHANNEL,
  WEIGHT_REMINDER_ID_PREFIX,
  WEIGHT_REMINDER_SCHEDULED_COUNT,
} from "@/constants/notifications/weight-reminder"
import type { NotificationData } from "@/schemas/notification"
import type { WeightReminderSettings } from "@/stores/weight-reminder/types"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { hasNotificationPermission } from "@/utils/notifications/has-notification-permission"
import { getWeightReminderOccurrences } from "@/utils/progress/get-weight-reminder-occurrences"

interface ScheduleWeightRemindersInput {
  settings: WeightReminderSettings
  timezone?: string
}

const cancel = async () => {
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
  await cancel()

  if (!settings.isEnabled || !(await hasNotificationPermission())) {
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
        },
      ),
    ),
  )
}

const scheduleAfterPreviousSync = async (
  previousSync: Promise<void>,
  input: ScheduleWeightRemindersInput,
) => {
  await Promise.allSettled([previousSync])
  await schedule(input)
}

let lastSync: Promise<void> = Promise.resolve()

const sync = (input: ScheduleWeightRemindersInput) => {
  lastSync = scheduleAfterPreviousSync(lastSync, input)

  return lastSync
}

export const weightReminderService = {
  sync,
  cancel,
}
