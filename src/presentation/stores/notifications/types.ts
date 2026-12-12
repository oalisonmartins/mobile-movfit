import { AppNotification } from "@/domain/types/notification"

export interface ReceiveNotificationInput {
  sourceId: string
  type: AppNotification["type"]
  message: string
  receivedAt: string
}

type NotificationsStoreState = {
  items: AppNotification[]
}

type NotificationsStoreActions = {
  push: (
    notification: Omit<AppNotification, "id" | "read" | "receivedAt">,
  ) => void
  markAllRead: () => void
  clear: () => void
  receive: (input: ReceiveNotificationInput) => void
  markAsRead: (id: string) => void
  markSourceAsRead: (sourceId: string) => void
  removeOlderThan: (limit: Date) => void
}

export interface NotificationsStore {
  state: NotificationsStoreState
  actions: NotificationsStoreActions
}
