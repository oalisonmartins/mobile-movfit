import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { WEEK_DAY_LABELS, WEEK_DAY_SHORT_LABELS } from "@/constants/labels"
import type { DayDraft } from "@/types/workout-draft"

const DOT_SIZE = 6

type Props = {
  days: DayDraft[]
  selectedIndex: number
  invalidIndexes: number[]
  onSelect: (index: number) => void
}

export const WeekPicker = ({
  days,
  selectedIndex,
  invalidIndexes,
  onSelect,
}: Props) => {
  const {
    theme: { colors, radii, spacing },
  } = useUnistyles()
  const builder = colors.workout.builder

  return (
    <View
      style={[styles.container, { gap: spacing[1.5] }]}
      accessibilityRole="tablist"
    >
      {days.map((day, index) => {
        const isSelected = index === selectedIndex
        const isInvalid = invalidIndexes.includes(index)
        const tone = isSelected ? builder.dayActive : builder.day
        const trainingColor = isSelected
          ? builder.trainingActive
          : builder.training
        const dotColor = isInvalid
          ? builder.invalid
          : day.isRest
            ? builder.rest
            : trainingColor

        return (
          <Pressable
            key={day.weekDay}
            onPress={() => onSelect(index)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`${WEEK_DAY_LABELS[day.weekDay]}: ${day.isRest ? "descanso" : day.name || "treino"}${isInvalid ? ", com pendências" : ""}`}
            style={({ pressed }) => [
              styles.day,
              {
                gap: spacing[1.5],
                paddingVertical: spacing[2.5],
                borderRadius: radii.field,
                borderColor: tone.border,
                backgroundColor: tone.background,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Text variant="micro" color={isSelected ? tone.name : tone.label}>
              {WEEK_DAY_SHORT_LABELS[day.weekDay]}
            </Text>
            <View
              style={[
                styles.dot,
                { borderRadius: radii.full, backgroundColor: dotColor },
              ]}
            />
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  day: {
    flex: 1,
    alignItems: "center",
    borderWidth: 1,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
  },
})
