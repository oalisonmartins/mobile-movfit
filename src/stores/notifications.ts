import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

import type { AppNotification } from "@/api/types"

/* Notificações recebidas via SSE. TODO(api): não há listagem nem "marcar como lida" no backend. */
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
      push: n =>
        set(s => ({
          items: [
            { ...n, id: `${n.type}-${Date.now()}`, receivedAt: new Date().toISOString(), read: false },
            ...s.items,
          ].slice(0, 30),
        })),
      markAllRead: () => set(s => ({ items: s.items.map(i => ({ ...i, read: true })) })),
      clear: () => set({ items: [] }),
    }),
    { name: "movfit:notifications", storage: createJSONStorage(() => AsyncStorage) },
  ),
)
