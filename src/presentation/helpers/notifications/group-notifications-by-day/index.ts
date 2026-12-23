import type { AppNotification } from "@/application/contracts/notification"
import { getGroupTitle } from "./get-group-title"
import { GroupLabels } from "./types"

export function groupNotificationsByDay(
  notifications: AppNotification[],
  labels: GroupLabels,
) {
  const groups = new Map<string, AppNotification[]>()

  for (const notification of notifications) {
    const receivedAt = new Date(notification.receivedAt)
    const title = getGroupTitle(receivedAt, labels)

    groups.set(title, [...(groups.get(title) ?? []), notification])
  }

  return Array.from(groups.entries()).map(([title, items]) => {
    return {
      title,
      items,
    }
  })
}
