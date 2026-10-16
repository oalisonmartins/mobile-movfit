import type { ErrorBoundaryProps } from "expo-router"
import { View } from "react-native"

import { ThemeProvider, useTheme } from "@/contexts/theme"
import { ErrorState } from "./Feedback"

export function ErrorBoundary(props: ErrorBoundaryProps) {
  return (
    <ThemeProvider>
      <ErrorFallback {...props} />
    </ThemeProvider>
  )
}

function ErrorFallback({ error, retry }: ErrorBoundaryProps) {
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
