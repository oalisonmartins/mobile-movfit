import { Reminder, ReminderKind } from "@/domain/types/reminder"

export type ReplaceRemindersInput = {
  kind: ReminderKind
  reminders: Reminder[]
}
