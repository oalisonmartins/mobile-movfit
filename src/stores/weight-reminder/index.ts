import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { DEFAULT_WEIGHT_REMINDER_SETTINGS } from "@/constants/weight-reminder/settings"
import { WeightReminderStore } from "./types"

export const WEIGHT_REMINDER_STORE_KEY = "@movfit:weight-reminder" as const

export const useWeightReminder = create<WeightReminderStore>()(
  persist(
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
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ state }) => ({
        state: {
          settings: state.settings,
        },
      }),
    },
  ),
)
