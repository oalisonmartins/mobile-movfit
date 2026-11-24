import { Event, EventType } from "@notifee/react-native"
import { useNotifications } from "@/stores/notifications"
import { receiveNotification } from "./receive-notification"

const READ_EVENT_TYPES = [
  EventType.PRESS,
  EventType.ACTION_PRESS,
  EventType.DISMISSED,
]

const RECEIVED_EVENT_TYPES = [EventType.DELIVERED, ...READ_EVENT_TYPES]

export const handleNotificationEvent = async ({ type, detail }: Event) => {
  if (!RECEIVED_EVENT_TYPES.includes(type) || !detail.notification) {
    return null
  }

  if (!useNotifications.persist.hasHydrated()) {
    await useNotifications.persist.rehydrate()
  }

  const receivedNotification = receiveNotification({
    notification: detail.notification,
  })

  if (receivedNotification === null) {
    return null
  }

  if (READ_EVENT_TYPES.includes(type)) {
    useNotifications
      .getState()
      .actions.markSourceAsRead(receivedNotification.sourceId)
  }

  return receivedNotification
}
