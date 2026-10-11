import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

import type { Scheme } from "@/theme/theme"

export type ThemeMode = Scheme | "system"

interface ThemeState {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    set => ({
      mode: "system",
      setMode: mode => set({ mode }),
    }),
    { name: "movfit:theme", storage: createJSONStorage(() => AsyncStorage) },
  ),
)
