import { useEffect } from "react"
import { UnistylesRuntime } from "react-native-unistyles"
import { useThemeStore } from "@/stores/theme"

export const useThemeSync = () => {
  const mode = useThemeStore(state => state.mode)

  useEffect(() => {
    if (mode === "system") {
      UnistylesRuntime.setAdaptiveThemes(true)
      return
    }

    UnistylesRuntime.setAdaptiveThemes(false)
    UnistylesRuntime.setTheme(mode)
  }, [mode])
}
