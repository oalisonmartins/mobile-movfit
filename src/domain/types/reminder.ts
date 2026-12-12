import type { NotificationData } from "@/infrastructure/notifications/schemas/notification"
import type { NotificationOptionId } from "@/presentation/stores/preferences/types"

export type ReminderKind = NotificationOptionId

export interface Reminder {
  id: string
  type: NotificationData["type"]
  title: string
  body: string
  scheduledAt: Date
  // Repeats every day from scheduledAt, so reminders keep firing when the app is not opened.
  repeatsDaily?: boolean
}
