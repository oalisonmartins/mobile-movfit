import notifee, { EventType } from "@notifee/react-native"
import { openNotificationRoute } from "./open-notification-route"

export const openInitialNotification = async () => {
  const initialNotification = await notifee.getInitialNotification()

  if (!initialNotification) return

  await openNotificationRoute({
    type: EventType.PRESS,
    detail: initialNotification,
  })
}
