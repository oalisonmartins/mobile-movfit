import { useEffect } from "react"
import { UnistylesRuntime } from "react-native-unistyles"
import { useTheme } from "@/presentation/stores/theme"

export const useThemeSync = () => {
  const mode = useTheme(({ state }) => state.mode)

  useEffect(() => {
    if (mode === "system") {
      UnistylesRuntime.setAdaptiveThemes(true)
      return
    }

    UnistylesRuntime.setAdaptiveThemes(false)
    UnistylesRuntime.setTheme(mode)
  }, [mode])
}
