import { Scheme } from "@/shared/theme"

export type ThemeMode = Scheme | "system"

type ThemeStoreState = {
  mode: ThemeMode
}

type ThemeStoreActions = {
  setMode: (mode: ThemeMode) => void
}

export interface ThemeStore {
  state: ThemeStoreState
  actions: ThemeStoreActions
}
