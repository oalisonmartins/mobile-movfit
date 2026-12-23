import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BADGE_SIZE,
  CHECK_SIZE,
  CHECK_STROKE_WIDTH,
} from "@/presentation/constants/dashboard/today-agenda"
import { Icon } from "@/shared/components/icon"
import { radii } from "@/shared/theme"

export function DoneBadge() {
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

const styles = StyleSheet.create(theme => {
  return {
    badge: {
      width: BADGE_SIZE,
      height: BADGE_SIZE,
      borderRadius: radii.full,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.colors.today.doneBackground,
    },
  }
})
