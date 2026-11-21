import { router } from "expo-router"
import { useEffect } from "react"
import { toast } from "sonner-native"
import { NOTIFICATION_ROUTES } from "@/constants/notifications"
import { NOTIFICATIONS_COPY } from "@/copies/screens/notifications"
import { notificationService } from "@/services/notification-service"
import { useNotificationsStore } from "@/stores/notifications"
import type { AppNotification } from "@/types/notification"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { formatTime } from "@/utils/dates/format-time"
import { groupNotificationsByDay } from "@/utils/notifications/group-notifications-by-day"

const hasTime = (receivedAt: string) => receivedAt.includes("T")

const useNotifications = () => {
  const items = useNotificationsStore(state => state.items)

  useEffect(() => {
    notificationService.removeExpired()
  }, [])

  const groups = groupNotificationsByDay(items, {
    today: NOTIFICATIONS_COPY.today,
    yesterday: NOTIFICATIONS_COPY.yesterday,
    formatDate: date => formatInTimezone(date, "d 'de' MMMM"),
  }).map(group => ({
    title: group.title,
    items: group.items.map(item => ({
      id: item.id,
      type: item.type,
      title: NOTIFICATIONS_COPY.titles[item.type],
      body: item.message,
      time: hasTime(item.receivedAt) ? formatTime(item.receivedAt) : "",
      isUnread: !item.read,
      notification: item,
    })),
  }))

  const openNotification = async (notification: AppNotification) => {
    router.navigate(NOTIFICATION_ROUTES[notification.type])

    try {
      await notificationService.markAsRead(notification)
    } catch {
      toast.error(NOTIFICATIONS_COPY.trayError)
    }
  }

  return {
    groups,
    isEmpty: items.length === 0,
    onBack: () => router.back(),
    onSettingsPress: () => router.push("/profile/settings"),
    onNotificationPress: openNotification,
  }
}

export type NotificationsState = ReturnType<typeof useNotifications>

export default useNotifications
