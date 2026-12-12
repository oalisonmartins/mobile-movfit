import { WifiOff } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { BANNER_RADIUS } from "@/constants/offline-banner"
import { sizes, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"
import { useConnectivity } from "@/presentation/hooks/use-connectivity"

export const OfflineBanner = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { isOffline, message } = useConnectivity()

  if (!isOffline) {
    return null
  }

  return (
    <View
      accessible
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={styles.container}
    >
      <WifiOff size={sizes.icon.md} color={colors.offline.icon} />

      <Text variant="sm" color={colors.offline.text} style={styles.text}>
        {message}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    paddingVertical: spacing[2.5],
    paddingHorizontal: spacing[3.5],
    borderRadius: BANNER_RADIUS,
    backgroundColor: theme.colors.offline.background,
  },
  text: {
    flex: 1,
  },
}))
