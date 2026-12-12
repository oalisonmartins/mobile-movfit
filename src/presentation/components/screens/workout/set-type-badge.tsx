import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fonts } from "@/constants/theme"
import { BADGE_RADIUS, DIMENSIONS } from "@/constants/workout/set-type-badge"
import { Text } from "@/presentation/components/shared/text"
import { getSetTypeBackground } from "@/utils/workouts/sessions/get-set-type-background"
import { getSetTypeColor } from "@/utils/workouts/sessions/get-set-type-color"

interface SetTypeBadgeProps {
  typeId: string
  label: string
  size?: keyof typeof DIMENSIONS
}

export const SetTypeBadge = ({
  typeId,
  label,
  size = "md",
}: SetTypeBadgeProps) => {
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
