import { type ErrorBoundaryProps } from "expo-router"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ErrorState } from "@/presentation/components/shared/feedback"

export const ErrorFallback = ({ error, retry }: ErrorBoundaryProps) => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: sizes.screen.paddingX,
        backgroundColor: colors.surface.background,
      }}
    >
      <ErrorState
        message={error.message || "Ocorreu um erro inesperado."}
        onRetry={retry}
      />
    </View>
  )
}
