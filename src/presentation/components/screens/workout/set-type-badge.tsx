import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  BADGE_RADIUS,
  DIMENSIONS,
} from "@/presentation/constants/workout/set-type-badge"
import { getSetTypeBackground } from "@/presentation/helpers/workouts/sessions/get-set-type-background"
import { getSetTypeColor } from "@/presentation/helpers/workouts/sessions/get-set-type-color"
import { Text } from "@/shared/components/text"
import { fonts } from "@/shared/theme"

interface SetTypeBadgeProps {
  typeId: string
  label: string
  size?: keyof typeof DIMENSIONS
}

export function SetTypeBadge({
  typeId,
  label,
  size = "md",
}: SetTypeBadgeProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const dimension = DIMENSIONS[size]

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.badge,
        {
          width: dimension,
          height: dimension,
          backgroundColor: getSetTypeBackground(colors, typeId),
        },
      ]}
    >
      <Text
        variant="label"
        color={getSetTypeColor(colors, typeId)}
        style={styles.label}
      >
        {label}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  badge: {
    flexShrink: 0,
    borderRadius: BADGE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: fonts.extrabold,
  },
})
