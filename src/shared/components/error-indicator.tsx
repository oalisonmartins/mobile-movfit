import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ErrorState } from "@/shared/components/feedback"

interface ErrorIndicatorProps {
  errorMessage: string
  refetchFn: () => void
}

export function ErrorIndicator({
  errorMessage,
  refetchFn,
}: ErrorIndicatorProps) {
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
        message={errorMessage}
        onRetry={() => {
          refetchFn()
        }}
      />
    </View>
  )
}
