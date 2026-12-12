import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { WEEK_DAY_LABELS } from "@/constants/labels"
import { fontSize, fonts, spacing } from "@/constants/theme"
import {
  DAY_HEIGHT,
  DAY_RADIUS,
  SELECTED_BORDER_WIDTH,
} from "@/constants/weight/reminder-sheet"
import { WEEK_DAYS } from "@/domain/enums/workout"
import { Text } from "@/presentation/components/shared/text"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { useWeightReminderSheet } from "./context"

const { reminderSheet: COPY } = PROGRESS_COPY

export const DayPicker = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const {
    isEnabled,
    weekDay: selectedWeekDay,
    setWeekDay,
  } = useWeightReminderSheet()
  const area = colors.area.progress

  if (!isEnabled) {
    return null
  }

  return (
    <View style={styles.container}>
      <Text variant="label" tone="secondary">
        {COPY.weekDay}
      </Text>

      <View
        style={styles.days}
        accessibilityRole="radiogroup"
        accessibilityLabel={COPY.weekDayLabel}
      >
        {WEEK_DAYS.map(weekDay => {
          const isSelected = weekDay === selectedWeekDay

          return (
            <Pressable
              key={weekDay}
              accessibilityRole="radio"
              accessibilityLabel={WEEK_DAY_LABELS[weekDay]}
              accessibilityState={{ checked: isSelected }}
              onPress={() => setWeekDay(weekDay)}
              style={[
                styles.day,
                isSelected
                  ? {
                      backgroundColor: area.soft,
                      borderColor: area.accent,
                      borderWidth: SELECTED_BORDER_WIDTH,
                    }
                  : { borderColor: colors.surface.border },
              ]}
            >
              <Text
                style={[
                  styles.letter,
                  { color: isSelected ? area.ink : colors.text.muted },
                ]}
              >
                {COPY.weekDayLetters[weekDay]}
              </Text>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2.5],
  },
  days: {
    flexDirection: "row",
    gap: spacing[1.5],
  },
  day: {
    flex: 1,
    height: DAY_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: DAY_RADIUS,
    borderWidth: 1,
  },
  letter: {
    fontFamily: fonts.extrabold,
    fontSize: fontSize.base,
  },
})
