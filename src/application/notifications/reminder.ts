import type { ReminderKind } from "@/application/contracts/reminder"
import { REMINDER_KINDS } from "@/application/contracts/reminder"
import type { ReplaceRemindersInput } from "@/application/contracts/reminders"
import { replaceReminders } from "@/application/helpers/notifications/reminders/replace-reminders"

const lastSyncByKind = new Map<ReminderKind, Promise<void>>()

async function replaceAfterPreviousSync(
  previousSync: Promise<void>,
  input: ReplaceRemindersInput,
) {
  await Promise.allSettled([previousSync])
  await replaceReminders(input)
}

function sync(input: ReplaceRemindersInput) {
  const previousSync = lastSyncByKind.get(input.kind) ?? Promise.resolve()
  const nextSync = replaceAfterPreviousSync(previousSync, input)

  lastSyncByKind.set(input.kind, nextSync)

  return nextSync
}

async function cancelAll() {
  await Promise.all(
    REMINDER_KINDS.map(kind => {
      return sync({ kind, reminders: [] })
    }),
  )
}

export const reminderScheduler = {
  sync,
  cancelAll,
}
