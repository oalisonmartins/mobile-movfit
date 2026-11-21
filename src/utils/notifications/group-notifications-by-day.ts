import { isToday, isYesterday } from "date-fns"
import type { AppNotification } from "@/types/notification"

interface GroupLabels {
  today: string
  yesterday: string
  formatDate: (date: Date) => string
}

export const groupNotificationsByDay = (
  notifications: AppNotification[],
  labels: GroupLabels,
) => {
  const groups = new Map<string, AppNotification[]>()

  for (const notification of notifications) {
    const receivedAt = new Date(notification.receivedAt)
    const title = isToday(receivedAt)
      ? labels.today
      : isYesterday(receivedAt)
        ? labels.yesterday
        : labels.formatDate(receivedAt)

    groups.set(title, [...(groups.get(title) ?? []), notification])
  }

  return [...groups.entries()].map(([title, items]) => ({ title, items }))
}
