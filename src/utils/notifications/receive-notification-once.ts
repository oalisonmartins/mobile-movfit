import { useNotifications } from "@/presentation/stores/notifications"
import type { ReceiveNotificationInput } from "@/presentation/stores/notifications/types"

export const receiveNotificationOnce = (
  notification: Omit<ReceiveNotificationInput, "receivedAt">,
) => {
  const {
    state: { items },
    actions: { receive },
  } = useNotifications.getState()

  if (items.some(item => item.sourceId === notification.sourceId)) {
    return
  }

  receive({
    ...notification,
    receivedAt: new Date().toISOString(),
  })
}
