import { Notification } from "@notifee/react-native"
import { notificationDataSchema } from "@/infrastructure/notifications/schemas/notification"

export const parseNotificationData = (notification: Notification) => {
  const result = notificationDataSchema.safeParse(notification.data)

  if (result.success) {
    return result.data
  }

  return null
}
