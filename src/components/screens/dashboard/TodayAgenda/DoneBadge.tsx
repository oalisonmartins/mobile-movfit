import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { radii } from "@/constants/theme"

const BADGE_SIZE = 28
const CHECK_SIZE = 14
const CHECK_STROKE_WIDTH = 3

export const DoneBadge = () => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.badge, { backgroundColor: colors.today.doneBackground }]}
    >
      <Icon
        name="check"
        size={CHECK_SIZE}
        color={colors.today.doneIcon}
        strokeWidth={CHECK_STROKE_WIDTH}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  badge: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
})
