import { useNotifications } from "@/application/stores/notifications"
import { ReceiveNotificationInput } from "@/application/types/stores/notifications"

export function receiveNotificationOnce(
  notification: Omit<ReceiveNotificationInput, "receivedAt">,
) {
  const {
    state: { items },
    actions: { receive },
  } = useNotifications.getState()

  if (
    items.some(item => {
      return item.sourceId === notification.sourceId
    })
  ) {
    return
  }

  receive({
    ...notification,
    receivedAt: new Date().toISOString(),
  })
}
