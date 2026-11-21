import notifee from "@notifee/react-native"
import { subDays } from "date-fns"
import { MAX_NOTIFICATION_AGE_IN_DAYS } from "@/constants/notifications"
import { useNotificationsStore } from "@/stores/notifications"
import type { AppNotification } from "@/types/notification"

export const notificationService = {
  removeExpired: () => {
    useNotificationsStore
      .getState()
      .removeOlderThan(subDays(new Date(), MAX_NOTIFICATION_AGE_IN_DAYS))
  },
  markAsRead: async (notification: AppNotification) => {
    useNotificationsStore.getState().markAsRead(notification.id)

    if (!notification.sourceId) return

    await notifee.cancelDisplayedNotification(notification.sourceId)
  },
}
