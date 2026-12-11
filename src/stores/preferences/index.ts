import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { PreferencesStore } from "./types"

export const PREFERENCES_STORE_KEY = "@movfit:preferences" as const

export const usePreferences = create<PreferencesStore>()(
  persist(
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
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ state }) => ({ state }),
    },
  ),
)
