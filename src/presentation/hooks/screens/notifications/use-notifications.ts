import { router } from "expo-router"
import { useEffect } from "react"
import type { AppNotification } from "@/application/contracts/notification"
import { notificationController } from "@/application/controllers/notification-controller"
import { formatInTimezone } from "@/application/helpers/dates/format-in-timezone"
import { formatTime } from "@/application/helpers/dates/format-time"
import { useNotifications } from "@/application/stores/notifications"
import { NOTIFICATION_ROUTES } from "@/presentation/constants/notifications/routes"
import { NOTIFICATIONS_COPY } from "@/presentation/copies/screens/notifications"
import { groupNotificationsByDay } from "@/presentation/helpers/notifications/group-notifications-by-day"
import { toast } from "@/shared/lib/toast"

function hasTime(receivedAt: string) {
  return receivedAt.includes("T")
}

export function useNotificationsScreen() {
  const items = useNotifications(({ state }) => {
    return state.items
  })

  useEffect(() => {
    notificationController.removeExpired()
  }, [])

  const groups = groupNotificationsByDay(items, {
    today: NOTIFICATIONS_COPY.today,
    yesterday: NOTIFICATIONS_COPY.yesterday,
    formatDate: date => {
      return formatInTimezone(date, "d 'de' MMMM")
    },
  }).map(group => {
    return {
      title: group.title,
      items: group.items.map(item => {
        return {
          id: item.id,
          type: item.type,
          title: NOTIFICATIONS_COPY.titles[item.type],
          body: item.message,
          time: hasTime(item.receivedAt) ? formatTime(item.receivedAt) : "",
          isUnread: !item.read,
          notification: item,
        }
      }),
    }
  })

  async function openNotification(notification: AppNotification) {
    router.navigate(NOTIFICATION_ROUTES[notification.type])

    try {
      await notificationController.markAsRead(notification)
    } catch {
      toast.error(NOTIFICATIONS_COPY.trayError)
    }
  }

  return {
    groups,
    isEmpty: items.length === 0,
    onBack: () => {
      router.back()
    },
    onSettingsPress: () => {
      router.push("/profile/settings")
    },
    onNotificationPress: openNotification,
  }
}

export type UseNotificationsScreenReturn = ReturnType<
  typeof useNotificationsScreen
>
