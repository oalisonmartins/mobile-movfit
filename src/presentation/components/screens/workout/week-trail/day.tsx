import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { sizes } from "@/constants/theme"
import {
  SELECTED_MARK_HEIGHT,
  SELECTED_MARK_WIDTH,
} from "@/constants/workout/week-trail"
import type { WeekTrailStatus } from "@/domain/types/workout-volume"
import { Text } from "@/presentation/components/shared/text"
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

export const Day = ({
  label,
  letter,
  status,
  isToday,
  isSelected,
  accessibilityLabel,
  onPress,
}: DayProps) => {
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
      style={({ pressed }) => [
        styles.container,
        { gap: spacing[2], opacity: pressed ? motion.pressedOpacity : 1 },
      ]}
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
