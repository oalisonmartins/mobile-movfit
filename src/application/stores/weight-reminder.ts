import {
  DEFAULT_WEIGHT_REMINDER_SETTINGS,
  WEIGHT_REMINDER_STORE_KEY,
} from "@/application/constants/stores/weight-reminder"
import { createPersistedStore } from "@/application/storage/create-persisted-store"
import { WeightReminderStore } from "@/application/types/stores/weight-reminder"

export const useWeightReminder = createPersistedStore<WeightReminderStore>()(
  set => {
    return {
      state: {
        settings: DEFAULT_WEIGHT_REMINDER_SETTINGS,
      },
      actions: {
        setSettings: settings => {
          return set({
            state: { settings },
          })
        },
      },
    }
  },
  {
    name: WEIGHT_REMINDER_STORE_KEY,
    version: 1,
    isUserData: true,
    partialize: ({ state }) => {
      return {
        state: {
          settings: state.settings,
        },
      }
    },
  },
)
