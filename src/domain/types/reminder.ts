import type { AppNotification } from "./notification"

export const REMINDER_KINDS = [
  "workout",
  "hydration",
  "meals",
  "weekly",
] as const
export type ReminderKind = (typeof REMINDER_KINDS)[number]
export interface Reminder {
  id: string
  type: AppNotification["type"]
  title: string
  body: string
  scheduledAt: Date
  // Repeats every day from scheduledAt, so reminders keep firing when the app is not opened.
  repeatsDaily?: boolean
}
