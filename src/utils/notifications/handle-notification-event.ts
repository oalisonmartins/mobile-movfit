import { Event, EventType } from "@notifee/react-native"
import { useNotificationsStore } from "@/stores/notifications"
import { ensureNotificationsHydrated } from "./ensure-notifications-hydrated"
import { receiveNotification } from "./receive-notification"

const READ_EVENT_TYPES = [
  EventType.PRESS,
  EventType.ACTION_PRESS,
  EventType.DISMISSED,
]

const RECEIVED_EVENT_TYPES = [EventType.DELIVERED, ...READ_EVENT_TYPES]

export const handleNotificationEvent = async ({ type, detail }: Event) => {
  if (!RECEIVED_EVENT_TYPES.includes(type) || !detail.notification) return null

  await ensureNotificationsHydrated()

  const receivedNotification = receiveNotification({
    notification: detail.notification,
  })

  if (!receivedNotification) return null

  if (READ_EVENT_TYPES.includes(type)) {
    useNotificationsStore
      .getState()
      .markSourceAsRead(receivedNotification.sourceId)
  }

  return receivedNotification
}
