import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { ICON_STROKE_WIDTH } from "@/presentation/constants/auth/credential-error-banner"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

interface CredentialErrorBannerProps {
  message: string
}

export function CredentialErrorBanner({ message }: CredentialErrorBannerProps) {
  const {
    theme: { colors, sizes },
  } = useUnistyles()

  const { palette } = colors
  const { icon } = sizes

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
      style={styles.banner}
    >
      <Icon
        name="alert"
        size={icon.md}
        color={palette.danger}
        strokeWidth={ICON_STROKE_WIDTH}
      />

      <Text variant="body" color={palette.dangerInk} style={styles.message}>
        {message}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    banner: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: spacing[2.5],
      paddingVertical: spacing[3],
      paddingHorizontal: spacing[3.5],
      borderRadius: radii.xl,
      backgroundColor: theme.colors.palette.dangerSoft,
    },
    message: {
      flex: 1,
    },
  }
})
