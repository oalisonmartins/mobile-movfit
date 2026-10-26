import { ActivityIndicator, View } from "react-native"
import { useTheme } from "@/contexts/theme"

export const LoadingIndicator = () => {
  const { colors } = useTheme()

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.surface.background,
      }}
    >
      <ActivityIndicator color={colors.status.activityIndicator} />
    </View>
  )
}
