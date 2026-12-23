import { createPersistedStore } from "@/application/storage/create-persisted-store"
import { THEME_STORE_KEY } from "@/presentation/constants/stores/theme"
import { ThemeStore } from "@/presentation/types/stores/theme"

export const useTheme = createPersistedStore<ThemeStore>()(
  set => {
    return {
      state: {
        mode: "system",
      },
      actions: {
        setMode: mode => {
          return set({
            state: { mode },
          })
        },
      },
    }
  },
  {
    name: THEME_STORE_KEY,
    isUserData: false,
    partialize: ({ state }) => {
      return { state }
    },
  },
)
