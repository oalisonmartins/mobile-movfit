import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from "react"
import { AccessibilityInfo, useColorScheme } from "react-native"
import { UnistylesRuntime } from "react-native-unistyles"
import { getTheme, type Scheme, type Theme } from "@/constants/theme"
import { type ThemeMode, useThemeStore } from "@/stores/theme"

type ThemeContextValue = Theme & {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
  toggle: () => void
  reduceMotion: boolean
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

type Props = {
  children: ReactNode
}

export const ThemeProvider = ({ children }: Props) => {
  const system = useColorScheme()
  const reduceMotion = useReducedMotion()
  const { mode, setMode } = useThemeStore()

  const scheme: Scheme = mode === "system" ? (system === "dark" ? "dark" : "light") : mode

  useEffect(() => {
    if (mode === "system") {
      UnistylesRuntime.setAdaptiveThemes(true)
      return
    }

    UnistylesRuntime.setAdaptiveThemes(false)
    UnistylesRuntime.setTheme(mode)
  }, [mode])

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

  return <ThemeContext value={value}>{children}</ThemeContext>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)

  if (!ctx) {
    throw new Error("useTheme precisa estar dentro de <ThemeProvider>")
  }

  return ctx
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(false)

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduce)

    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduce)

    return () => sub.remove()
  }, [])

  return reduce
}
