import { createPersistedStore } from "@/infrastructure/storage/create-persisted-store"
import { PreferencesStore } from "./types"

export const PREFERENCES_STORE_KEY = "@movfit:preferences" as const

export const usePreferences = createPersistedStore<PreferencesStore>()(
  set => ({
    state: {
      notifications: {
        workout: true,
        hydration: true,
        meals: true,
        weekly: true,
      },
      hasRequestedNotificationPermission: false,
    },
    actions: {
      setNotifications: notifications =>
        set(({ state }) => ({ state: { ...state, notifications } })),
      markNotificationPermissionRequested: () =>
        set(({ state }) => ({
          state: { ...state, hasRequestedNotificationPermission: true },
        })),
    },
  }),
  {
    name: PREFERENCES_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => ({ state }),
  },
)
