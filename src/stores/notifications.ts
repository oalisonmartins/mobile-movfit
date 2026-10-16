import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

import type { AppNotification } from "@/types/notification"
import { toApiDate } from "@/utils/dates/to-api-date"

interface NotificationsState {
  items: AppNotification[]
  push: (n: Omit<AppNotification, "id" | "read" | "receivedAt">) => void
  markAllRead: () => void
  clear: () => void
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
      markAllRead: () => set(s => ({ items: s.items.map(i => ({ ...i, read: true })) })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "@movfit:notifications",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)
