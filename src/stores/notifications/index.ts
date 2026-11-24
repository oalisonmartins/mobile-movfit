import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { MAX_STORED_NOTIFICATIONS } from "@/constants/notifications/inbox"
import { toApiDate } from "@/utils/dates/to-api-date"
import { createDeliveryId } from "@/utils/notifications/create-delivery-id"
import { NotificationsStore } from "./types"

export const NOTIFICATIONS_STORE_KEY = "@movfit:notifications" as const

export const useNotifications = create<NotificationsStore>()(
  persist(
    set => ({
      state: {
        items: [],
      },
      actions: {
        push: notification =>
          set(({ state }) => ({
            state: {
              items: [
                {
                  ...notification,
                  id: `${notification.type}-${Date.now()}`,
                  receivedAt: toApiDate(new Date()),
                  read: false,
                },
                ...state.items,
              ].slice(0, 30),
            },
          })),
        markAllRead: () =>
          set(({ state }) => ({
            state: {
              items: state.items.map(item => ({
                ...item,
                read: true,
              })),
            },
          })),
        clear: () =>
          set({
            state: {
              items: [],
            },
          }),
        receive: input =>
          set(({ state }) => {
            const id = createDeliveryId(input)

            if (state.items.some(item => item.id === id)) {
              return {
                state,
              }
            }

            return {
              state: {
                items: [{ ...input, id, read: false }, ...state.items].slice(
                  0,
                  MAX_STORED_NOTIFICATIONS,
                ),
              },
            }
          }),
        markAsRead: id =>
          set(({ state }) => ({
            state: {
              items: state.items.map(item =>
                item.id === id ? { ...item, read: true } : item,
              ),
            },
          })),
        removeOlderThan: limit =>
          set(({ state }) => ({
            state: {
              items: state.items.filter(
                item => new Date(item.receivedAt) >= limit,
              ),
            },
          })),
        markSourceAsRead: sourceId =>
          set(({ state }) => ({
            state: {
              items: state.items.map(item =>
                item.sourceId === sourceId ? { ...item, read: true } : item,
              ),
            },
          })),
      },
    }),
    {
      name: NOTIFICATIONS_STORE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ state }) => ({ state }),
    },
  ),
)
