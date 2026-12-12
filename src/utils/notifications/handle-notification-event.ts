import { Event } from "@notifee/react-native"
import {
  READ_EVENT_TYPES,
  RECEIVED_EVENT_TYPES,
} from "@/constants/notifications/events"
import { useNotifications } from "@/presentation/stores/notifications"
import { receiveNotification } from "./receive-notification"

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
