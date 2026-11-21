import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { radii, sizes, spacing } from "@/constants/theme"

const ICON_STROKE_WIDTH = 2.2

type Props = {
  message: string
}

export const CredentialErrorBanner = ({ message }: Props) => {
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
