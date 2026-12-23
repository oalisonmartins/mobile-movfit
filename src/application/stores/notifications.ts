import { uuid } from "expo"
import {
  MAX_STORED_NOTIFICATIONS,
  NOTIFICATIONS_STORE_KEY,
} from "@/application/constants/stores/notifications"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { createPersistedStore } from "@/application/storage/create-persisted-store"
import { NotificationsStore } from "@/application/types/stores/notifications"

export const useNotifications = createPersistedStore<NotificationsStore>()(
  set => {
    return {
      state: {
        items: [],
      },
      actions: {
        push: notification => {
          return set(({ state: { items } }) => {
            const newNotification = {
              ...notification,
              id: uuid.v4(),
              receivedAt: toApiDate(new Date()),
              read: false,
            }

            return {
              state: {
                items: [newNotification, ...items].slice(
                  0,
                  MAX_STORED_NOTIFICATIONS,
                ),
              },
            }
          })
        },
        markAllRead: () => {
          return set(({ state: { items } }) => {
            return {
              state: {
                items: items.map(item => {
                  return {
                    ...item,
                    read: true,
                  }
                }),
              },
            }
          })
        },
        clear: () => {
          return set({
            state: {
              items: [],
            },
          })
        },
        receive: input => {
          return set(({ state: { items } }) => {
            const id = uuid.v4()

            if (
              items.some(item => {
                return item.id === id
              })
            ) {
              return { state: { items } }
            }

            return {
              state: {
                items: [{ ...input, id, read: false }, ...items].slice(
                  0,
                  MAX_STORED_NOTIFICATIONS,
                ),
              },
            }
          })
        },
        markAsRead: id => {
          return set(({ state: { items } }) => {
            return {
              state: {
                items: items.map(item => {
                  return item.id === id ? { ...item, read: true } : item
                }),
              },
            }
          })
        },
        removeOlderThan: limit => {
          return set(({ state: { items } }) => {
            return {
              state: {
                items: items.filter(item => {
                  return new Date(item.receivedAt) >= limit
                }),
              },
            }
          })
        },
        markSourceAsRead: sourceId => {
          return set(({ state: { items } }) => {
            return {
              state: {
                items: items.map(item => {
                  return item.sourceId === sourceId
                    ? { ...item, read: true }
                    : item
                }),
              },
            }
          })
        },
      },
    }
  },
  {
    name: NOTIFICATIONS_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => {
      return { state }
    },
  },
)
