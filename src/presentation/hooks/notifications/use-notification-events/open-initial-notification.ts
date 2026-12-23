import notifee, { EventType } from "@notifee/react-native"
import { openNotificationRoute } from "./open-notification-route"

export async function openInitialNotification() {
  const initialNotification = await notifee.getInitialNotification()

  if (!initialNotification) {
    return
  }

  await openNotificationRoute({
    type: EventType.PRESS,
    detail: initialNotification,
  })
}
