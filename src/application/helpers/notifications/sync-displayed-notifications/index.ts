import notifee from "@notifee/react-native"
import { receiveNotification } from "@/application/helpers/notifications/receive-notification"
import { useNotifications } from "@/application/stores/notifications"
import { parseDisplayedDate } from "./parse-displayed-date"

export async function syncDisplayedNotifications() {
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
