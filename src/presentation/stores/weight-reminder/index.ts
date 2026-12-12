import { DEFAULT_WEIGHT_REMINDER_SETTINGS } from "@/constants/weight-reminder/settings"
import { createPersistedStore } from "@/infrastructure/storage/create-persisted-store"
import { WeightReminderStore } from "./types"

export const WEIGHT_REMINDER_STORE_KEY = "@movfit:weight-reminder" as const

export const useWeightReminder = createPersistedStore<WeightReminderStore>()(
  set => ({
    state: {
      settings: DEFAULT_WEIGHT_REMINDER_SETTINGS,
    },
    actions: {
      setSettings: settings =>
        set({
          state: {
            settings,
          },
        }),
    },
  }),
  {
    name: WEIGHT_REMINDER_STORE_KEY,
    version: 1,
    isUserData: true,
    partialize: ({ state }) => ({
      state: {
        settings: state.settings,
      },
    }),
  },
)
