import { Check } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

const INDICATOR_SIZE = 6

type Props = {
  label: string
  accessibilityLabel: string
  isSelected: boolean
  isToday: boolean
  isRest: boolean
  isCompleted: boolean
  onPress: () => void
}

export const Day = ({
  label,
  accessibilityLabel,
  isSelected,
  isToday,
  isRest,
  isCompleted,
  onPress,
}: Props) => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const dayColors = colors.workout.day

  const backgroundColor = isSelected
    ? dayColors.selectedBackground
    : isRest
      ? dayColors.restBackground
      : dayColors.background
  const borderColor = isSelected
    ? dayColors.selectedBackground
    : isToday
      ? dayColors.todayDot
      : dayColors.border
  const labelColor = isSelected
    ? dayColors.selectedText
    : isRest
      ? dayColors.restText
      : dayColors.text
  const indicatorColor = isSelected
    ? dayColors.selectedText
    : dayColors.todayDot

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.container,
        {
          gap: spacing[1.5],
          minHeight: sizes.minTouch + spacing[4],
          borderRadius: radii.tile,
          borderWidth: isToday && !isSelected ? 1.5 : 1,
          borderColor,
          backgroundColor,
        },
      ]}
    >
      <Text variant="micro" color={labelColor}>
        {label}
      </Text>

      <View style={styles.indicator}>
        {isCompleted ? (
          <Check
            size={sizes.icon.xs}
            color={isSelected ? dayColors.selectedText : colors.palette.success}
            strokeWidth={3}
          />
        ) : isRest ? null : (
          <View
            style={{
              width: INDICATOR_SIZE,
              height: INDICATOR_SIZE,
              borderRadius: radii.full,
              backgroundColor: indicatorColor,
            }}
          />
        )}
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  indicator: {
    height: 14,
    alignItems: "center",
    justifyContent: "center",
  },
})
