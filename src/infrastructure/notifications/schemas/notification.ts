import { z } from "zod"
import { NOTIFICATION_TYPES } from "@/constants/notifications/inbox"

export const notificationDataSchema = z.object({
  type: z.enum(NOTIFICATION_TYPES),
})

export type NotificationData = z.infer<typeof notificationDataSchema>
