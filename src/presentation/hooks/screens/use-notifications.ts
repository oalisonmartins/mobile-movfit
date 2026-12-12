import { router } from "expo-router"
import { useEffect } from "react"
import { NOTIFICATION_ROUTES } from "@/constants/notifications/inbox"
import type { AppNotification } from "@/domain/types/notification"
import { toast } from "@/infrastructure/lib/toast"
import { notificationService } from "@/infrastructure/notifications/notification-service"
import { NOTIFICATIONS_COPY } from "@/presentation/copies/screens/notifications"
import { useNotifications } from "@/presentation/stores/notifications"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { formatTime } from "@/utils/dates/format-time"
import { groupNotificationsByDay } from "@/utils/notifications/group-notifications-by-day"

const hasTime = (receivedAt: string) => receivedAt.includes("T")

const useNotificationsScreen = () => {
  const items = useNotifications(({ state }) => state.items)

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

export type NotificationsState = ReturnType<typeof useNotificationsScreen>

export default useNotificationsScreen
