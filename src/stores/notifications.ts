import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

import { MAX_STORED_NOTIFICATIONS } from "@/constants/notifications"
import type { AppNotification } from "@/types/notification"
import { toApiDate } from "@/utils/dates/to-api-date"

interface ReceiveNotificationInput {
  sourceId: string
  type: AppNotification["type"]
  message: string
  receivedAt: string
}

const createDeliveryId = ({
  sourceId,
  receivedAt,
}: Pick<ReceiveNotificationInput, "sourceId" | "receivedAt">) => {
  return `${sourceId}-${toApiDate(new Date(receivedAt))}`
}

interface NotificationsState {
  items: AppNotification[]
  push: (n: Omit<AppNotification, "id" | "read" | "receivedAt">) => void
  markAllRead: () => void
  clear: () => void
  receive: (input: ReceiveNotificationInput) => void
  markAsRead: (id: string) => void
  markSourceAsRead: (sourceId: string) => void
  removeOlderThan: (limit: Date) => void
}

export const useNotificationsStore = create<NotificationsState>()(
  persist(
    set => ({
      items: [],
      push: notification =>
        set(s => ({
          items: [
            {
              ...notification,
              id: `${notification.type}-${Date.now()}`,
              receivedAt: toApiDate(new Date()),
              read: false,
            },
            ...s.items,
          ].slice(0, 30),
        })),
      markAllRead: () =>
        set(s => ({ items: s.items.map(i => ({ ...i, read: true })) })),
      clear: () => set({ items: [] }),
      receive: input =>
        set(state => {
          const id = createDeliveryId(input)

          if (state.items.some(item => item.id === id)) return state

          return {
            items: [{ ...input, id, read: false }, ...state.items].slice(
              0,
              MAX_STORED_NOTIFICATIONS,
            ),
          }
        }),
      markAsRead: id =>
        set(state => ({
          items: state.items.map(item =>
            item.id === id ? { ...item, read: true } : item,
          ),
        })),
      removeOlderThan: limit =>
        set(state => ({
          items: state.items.filter(item => new Date(item.receivedAt) >= limit),
        })),
      markSourceAsRead: sourceId =>
        set(state => ({
          items: state.items.map(item =>
            item.sourceId === sourceId ? { ...item, read: true } : item,
          ),
        })),
    }),
    {
      name: "@movfit:notifications",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)
