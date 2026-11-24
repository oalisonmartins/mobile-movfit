import { Reminder, ReminderKind } from "@/types/reminder"

export type ReplaceRemindersInput = {
  kind: ReminderKind
  reminders: Reminder[]
}
