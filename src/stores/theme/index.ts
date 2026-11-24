import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { ThemeStore } from "./types"

export const THEME_STORE_KEY = "@movfit:theme" as const

export const useTheme = create<ThemeStore>()(
  persist(
    set => ({
      state: {
        mode: "system",
      },
      actions: {
        setMode: mode =>
          set({
            state: {
              mode,
            },
          }),
      },
    }),
    {
      name: THEME_STORE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ state }) => ({ state }),
    },
  ),
)
