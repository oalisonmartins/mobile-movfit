import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from "react"
import { AccessibilityInfo, useColorScheme } from "react-native"

import { type ThemeMode, useThemeStore } from "@/stores/theme"
import { getTheme, type Scheme, type Theme } from "./theme"

type ThemeContextValue = Theme & {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
  toggle: () => void
  reduceMotion: boolean
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme()
  const mode = useThemeStore(s => s.mode)
  const setMode = useThemeStore(s => s.setMode)
  const reduceMotion = useReducedMotion()

  const scheme: Scheme = mode === "system" ? (system === "dark" ? "dark" : "light") : mode

  const value = useMemo<ThemeContextValue>(
    () => ({
      ...getTheme(scheme),
      mode,
      setMode,
      toggle: () => setMode(scheme === "dark" ? "light" : "dark"),
      reduceMotion,
    }),
    [scheme, mode, setMode, reduceMotion],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme precisa estar dentro de <ThemeProvider>")
  return ctx
}

/** Respeita "Reduzir movimento" do sistema */
function useReducedMotion() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduce)
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduce)
    return () => sub.remove()
  }, [])
  return reduce
}

/** Duração de animação respeitando reduce motion */
export function useDuration(ms: number) {
  const { reduceMotion } = useTheme()
  return reduceMotion ? 0 : ms
}
