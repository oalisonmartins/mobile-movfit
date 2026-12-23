import notifee from "@notifee/react-native"
import { subDays } from "date-fns"
import type { AppNotification } from "@/application/contracts/notification"
import { useNotifications } from "@/application/stores/notifications"
import { MAX_NOTIFICATION_AGE_IN_DAYS } from "@/infrastructure/constants/notifications/inbox"

export const notificationInbox = {
  removeExpired: () => {
    const {
      actions: { removeOlderThan },
    } = useNotifications.getState()

    removeOlderThan(subDays(new Date(), MAX_NOTIFICATION_AGE_IN_DAYS))
  },
  markAsRead: async (notification: AppNotification) => {
    const {
      actions: { markAsRead },
    } = useNotifications.getState()

    markAsRead(notification.id)

    if (!notification.sourceId) {
      return
    }

    await notifee.cancelDisplayedNotification(notification.sourceId)
  },
}
