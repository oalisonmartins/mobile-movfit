import { View } from "react-native"
import { ErrorState } from "@/components/common/Feedback"
import { useTheme } from "@/contexts/theme"

type Props = {
  errorMessage: string
  refetchFn: () => void
}

export const ErrorIndicator = ({ errorMessage, refetchFn }: Props) => {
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
      <ErrorState message={errorMessage} onRetry={() => refetchFn()} />
    </View>
  )
}
