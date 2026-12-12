import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BADGE_SIZE,
  CHECK_SIZE,
  CHECK_STROKE_WIDTH,
} from "@/constants/dashboard/today-agenda"
import { radii } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"

export const DoneBadge = () => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.badge}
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

const styles = StyleSheet.create(theme => ({
  badge: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.today.doneBackground,
  },
}))
