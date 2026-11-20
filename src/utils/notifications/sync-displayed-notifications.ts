import notifee from "@notifee/react-native"
import { isValid } from "date-fns"
import { ensureNotificationsHydrated } from "./ensure-notifications-hydrated"
import { receiveNotification } from "./receive-notification"

const parseDisplayedDate = (date: unknown) => {
  if (typeof date === "number") return new Date(date).toISOString()

  if (typeof date !== "string") return undefined

  const parsedDate = /^\d+$/.test(date)
    ? new Date(Number(date))
    : new Date(date)

  return isValid(parsedDate) ? parsedDate.toISOString() : undefined
}

export const syncDisplayedNotifications = async () => {
  await ensureNotificationsHydrated()

  const displayedNotifications = await notifee.getDisplayedNotifications()

  for (const { notification, date } of displayedNotifications) {
    receiveNotification({ notification, receivedAt: parseDisplayedDate(date) })
  }
}
