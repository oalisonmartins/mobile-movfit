import type { ErrorBoundaryProps } from "expo-router"
import { View } from "react-native"

import { useTheme } from "@/theme/ThemeProvider"
import { ErrorState } from "./Feedback"

/** Error boundary global (expo-router) */
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  const { colors, sizes } = useTheme()
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: sizes.screen.paddingX,
        backgroundColor: colors.surface.background,
      }}
    >
      <ErrorState message={error.message || "Ocorreu um erro inesperado."} onRetry={retry} />
    </View>
  )
}
