import { WifiOff } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { sizes, spacing } from "@/constants/theme"
import { useConnectivity } from "@/hooks/use-connectivity"

const BANNER_RADIUS = 16

export const OfflineBanner = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { isOffline, message } = useConnectivity()

  if (!isOffline) return null

  return (
    <View
      accessible
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[styles.container, { backgroundColor: colors.offline.background }]}
    >
      <WifiOff size={sizes.icon.md} color={colors.offline.icon} />
      <Text variant="sm" color={colors.offline.text} style={styles.text}>
        {message}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    paddingVertical: spacing[2.5],
    paddingHorizontal: spacing[3.5],
    borderRadius: BANNER_RADIUS,
  },
  text: {
    flex: 1,
  },
})
