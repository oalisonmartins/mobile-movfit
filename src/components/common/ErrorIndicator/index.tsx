import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ErrorState } from "@/components/common/Feedback"

type Props = {
  errorMessage: string
  refetchFn: () => void
}

export const ErrorIndicator = ({ errorMessage, refetchFn }: Props) => {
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
      <ErrorState message={errorMessage} onRetry={() => refetchFn()} />
    </View>
  )
}
