import * as Notifications from "expo-notifications"

import type { WeightReminder } from "@/stores/preferences"

const KIND = "weight-reminder"

/**
 * Agenda notificações locais semanais do lembrete de pesagem.
 * TODO(api): não há endpoint para push token / lembretes no backend.
 */
export const scheduleWeightReminder = async (reminder: WeightReminder) => {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync()
  await Promise.all(
    scheduled
      .filter(n => n.content.data?.kind === KIND)
      .map(n => Notifications.cancelScheduledNotificationAsync(n.identifier)),
  )
  if (!reminder.enabled || reminder.days.length === 0) return true

  const { granted } = await Notifications.requestPermissionsAsync()
  if (!granted) return false

  const [hour = 7, minute = 0] = reminder.time.split(":").map(Number)
  await Promise.all(
    reminder.days.map(day =>
      Notifications.scheduleNotificationAsync({
        content: { title: "Hora de se pesar ⚖️", body: "Registre seu peso no Movfit.", data: { kind: KIND } },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
          // expo: 1 = domingo … 7 = sábado; app: 0 = segunda … 6 = domingo
          weekday: ((day + 1) % 7) + 1,
          hour,
          minute,
        },
      }),
    ),
  )
  return true
}
