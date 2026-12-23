import { useNotifications } from "@/application/stores/notifications"
import { parseNotificationData } from "@/infrastructure/helpers/notifications/parse-notification-data"
import { ReceiveNotificationInput } from "./types"

export function receiveNotification({
  notification,
  receivedAt = new Date().toISOString(),
}: ReceiveNotificationInput) {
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
