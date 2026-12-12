import { createPersistedStore } from "@/infrastructure/storage/create-persisted-store"
import { ThemeStore } from "./types"

export const THEME_STORE_KEY = "@movfit:theme" as const

export const useTheme = createPersistedStore<ThemeStore>()(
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
    isUserData: false,
    partialize: ({ state }) => ({ state }),
  },
)
