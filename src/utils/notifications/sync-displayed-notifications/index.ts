import notifee from "@notifee/react-native"
import { useNotifications } from "@/stores/notifications"
import { receiveNotification } from "../receive-notification"
import { parseDisplayedDate } from "./parse-displayed-date"

export const syncDisplayedNotifications = async () => {
  if (!useNotifications.persist.hasHydrated()) {
    await useNotifications.persist.rehydrate()
  }

  const displayedNotifications = await notifee.getDisplayedNotifications()

  for (const { notification, date } of displayedNotifications) {
    receiveNotification({
      notification,
      receivedAt: parseDisplayedDate(date),
    })
  }
}
