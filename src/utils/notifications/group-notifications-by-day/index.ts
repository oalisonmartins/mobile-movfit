import type { AppNotification } from "@/domain/types/notification"
import { getGroupTitle } from "./get-group-title"
import { GroupLabels } from "./types"

export const groupNotificationsByDay = (
  notifications: AppNotification[],
  labels: GroupLabels,
) => {
  const groups = new Map<string, AppNotification[]>()

  for (const notification of notifications) {
    const receivedAt = new Date(notification.receivedAt)
    const title = getGroupTitle(receivedAt, labels)

    groups.set(title, [...(groups.get(title) ?? []), notification])
  }

  return Array.from(groups.entries()).map(([title, items]) => ({
    title,
    items,
  }))
}
