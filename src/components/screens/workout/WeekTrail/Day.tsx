import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import type { WeekTrailStatus } from "@/types/training-volume"
import { SELECTED_MARK_HEIGHT, SELECTED_MARK_WIDTH } from "./constants"
import { Node } from "./Node"

type Props = {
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
}: Props) => {
  const {
    theme: { colors, fonts, radii, sizes, spacing, motion },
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
        {
          gap: spacing[2],
          minHeight: sizes.minTouch,
          opacity: pressed ? motion.pressedOpacity : 1,
        },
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
  },
})
