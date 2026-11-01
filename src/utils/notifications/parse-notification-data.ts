import { Notification } from "@notifee/react-native"
import { notificationDataSchema } from "@/schemas/notification"

export const parseNotificationData = (notification: Notification) => {
  const result = notificationDataSchema.safeParse(notification.data)

  return result.success ? result.data : null
}
