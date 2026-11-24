import { Notification } from "@notifee/react-native"
import { useNotifications } from "@/stores/notifications"
import { parseNotificationData } from "./parse-notification-data"

interface ReceiveNotificationInput {
  notification: Notification
  receivedAt?: string
}

export const receiveNotification = ({
  notification,
  receivedAt = new Date().toISOString(),
}: ReceiveNotificationInput) => {
  const notificationData = parseNotificationData(notification)
  const {
    actions: { receive },
  } = useNotifications.getState()

  if (!notification.id || !notification.title || !notificationData) {
    return null
  }

  receive({
    sourceId: notification.id,
    type: notificationData.type,
    message: notification.title,
    receivedAt,
  })

  return {
    sourceId: notification.id,
    ...notificationData,
  }
}
