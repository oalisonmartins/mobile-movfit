import { createPersistedStore } from "@/application/storage/create-persisted-store"
import { PREFERENCES_STORE_KEY } from "@/presentation/constants/stores/preferences"
import { PreferencesStore } from "@/presentation/types/stores/preferences"

export const usePreferences = createPersistedStore<PreferencesStore>()(
  set => {
    return {
      state: {
        notifications: {
          workout: true,
          hydration: false,
          meals: true,
          weekly: false,
        },
        hasRequestedNotificationPermission: false,
      },
      actions: {
        setNotifications: notifications => {
          return set(({ state }) => {
            return {
              state: {
                ...state,
                notifications,
              },
            }
          })
        },
        markNotificationPermissionRequested: () => {
          return set(({ state }) => {
            return {
              state: {
                ...state,
                hasRequestedNotificationPermission: true,
              },
            }
          })
        },
      },
    }
  },
  {
    name: PREFERENCES_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => {
      return { state }
    },
  },
)
