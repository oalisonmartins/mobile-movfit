import { NOTIFICATION_OPTIONS } from "@/constants/notifications/preferences"
import type { ReminderKind } from "@/domain/types/reminder"
import { replaceReminders } from "@/utils/notifications/reminders/replace-reminders"
import type { ReplaceRemindersInput } from "@/utils/notifications/reminders/replace-reminders/types"

const lastSyncByKind = new Map<ReminderKind, Promise<void>>()

const replaceAfterPreviousSync = async (
  previousSync: Promise<void>,
  input: ReplaceRemindersInput,
) => {
  await Promise.allSettled([previousSync])
  await replaceReminders(input)
}

const sync = (input: ReplaceRemindersInput) => {
  const previousSync = lastSyncByKind.get(input.kind) ?? Promise.resolve()
  const nextSync = replaceAfterPreviousSync(previousSync, input)

  lastSyncByKind.set(input.kind, nextSync)

  return nextSync
}

const cancelAll = async () => {
  await Promise.all(
    NOTIFICATION_OPTIONS.map(option =>
      sync({ kind: option.id, reminders: [] }),
    ),
  )
}

export const reminderService = {
  sync,
  cancelAll,
}
