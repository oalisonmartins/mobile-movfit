import notifee from "@notifee/react-native"
import { subDays } from "date-fns"
import { MAX_NOTIFICATION_AGE_IN_DAYS } from "@/constants/notifications/inbox"
import { useNotifications } from "@/stores/notifications"
import type { AppNotification } from "@/types/notification"

export const notificationService = {
  removeExpired: () => {
    useNotifications
      .getState()
      .actions.removeOlderThan(
        subDays(new Date(), MAX_NOTIFICATION_AGE_IN_DAYS),
      )
  },
  markAsRead: async (notification: AppNotification) => {
    useNotifications.getState().actions.markAsRead(notification.id)

    if (!notification.sourceId) return

    await notifee.cancelDisplayedNotification(notification.sourceId)
  },
}
