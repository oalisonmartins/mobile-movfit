import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { ICON_STROKE_WIDTH } from "@/constants/auth/credential-error-banner"
import { radii, sizes, spacing } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

interface CredentialErrorBannerProps {
  message: string
}

export const CredentialErrorBanner = ({
  message,
}: CredentialErrorBannerProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { palette } = colors

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
      style={[styles.banner, { backgroundColor: palette.dangerSoft }]}
    >
      <Icon
        name="alert"
        size={sizes.icon.md}
        color={palette.danger}
        strokeWidth={ICON_STROKE_WIDTH}
      />

      <Text variant="body" color={palette.dangerInk} style={styles.message}>
        {message}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing[2.5],
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[3.5],
    borderRadius: radii.xl,
  },
  message: {
    flex: 1,
  },
})
