import notifee from "@notifee/react-native"
import { subDays } from "date-fns"
import { MAX_NOTIFICATION_AGE_IN_DAYS } from "@/constants/notifications/inbox"
import type { AppNotification } from "@/domain/types/notification"
import { useNotifications } from "@/presentation/stores/notifications"

export const notificationService = {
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
