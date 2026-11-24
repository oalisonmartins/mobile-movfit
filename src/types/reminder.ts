import type { NotificationData } from "@/schemas/notification"
import type { NotificationOptionId } from "@/stores/preferences/types"

export type ReminderKind = NotificationOptionId

export interface Reminder {
  id: string
  type: NotificationData["type"]
  title: string
  body: string
  scheduledAt: Date
}
