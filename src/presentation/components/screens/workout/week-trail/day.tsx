import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  SELECTED_MARK_HEIGHT,
  SELECTED_MARK_WIDTH,
} from "@/presentation/constants/workout/week-trail"
import { Text } from "@/shared/components/text"
import type { WeekTrailStatus } from "@/shared/contracts/workout"
import { sizes } from "@/shared/theme"
import { Node } from "./node"

interface DayProps {
  label: string
  letter: string | null
  status: WeekTrailStatus
  isToday: boolean
  isSelected: boolean
  accessibilityLabel: string
  onPress: () => void
}

export function Day({
  label,
  letter,
  status,
  isToday,
  isSelected,
  accessibilityLabel,
  onPress,
}: DayProps) {
  const {
    theme: { colors, fonts, radii, spacing, motion },
  } = useUnistyles()
  const trail = colors.workout.trail

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => {
        return [
          styles.container,
          { gap: spacing[2], opacity: pressed ? motion.pressedOpacity : 1 },
        ]
      }}
    >
      <Text
        variant="micro"
        color={isToday ? trail.labelToday : trail.label}
        style={isToday ? { fontFamily: fonts.extrabold } : undefined}
      >
        {label}
      </Text>

      <Node status={status} letter={letter} />

      <View
        style={{
          width: SELECTED_MARK_WIDTH,
          height: SELECTED_MARK_HEIGHT,
          borderRadius: radii.full,
          backgroundColor: isSelected ? trail.selectedMark : "transparent",
        }}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    minHeight: sizes.minTouch,
  },
})
