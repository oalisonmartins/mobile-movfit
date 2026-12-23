import { WifiOff } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { BANNER_RADIUS } from "@/presentation/constants/offline-banner"
import { useConnectivity } from "@/presentation/hooks/use-connectivity"
import { Text } from "@/shared/components/text"
import { sizes, spacing } from "@/shared/theme"

export function OfflineBanner() {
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

const styles = StyleSheet.create(theme => {
  return {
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
  }
})
