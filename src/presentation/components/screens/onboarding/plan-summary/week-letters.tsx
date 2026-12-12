import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { WEEK_DAY_SHORT_LABELS } from "@/constants/labels"
import { fonts, spacing } from "@/constants/theme"
import { WEEK_DAYS, type WeekDay } from "@/domain/enums/workout"
import { LetterTile } from "@/presentation/components/shared/letter-tile"
import { Text } from "@/presentation/components/shared/text"
import { getWeekDayLetters } from "@/presentation/components/shared/week-day-picker"

interface WeekLettersProps {
  workoutWeekDays: WeekDay[]
}

export const WeekLetters = ({ workoutWeekDays }: WeekLettersProps) => {
  const lettersByWeekDay = getWeekDayLetters(workoutWeekDays)

  return (
    <View style={styles.container}>
      {WEEK_DAYS.map(weekDay => {
        const letter = lettersByWeekDay.get(weekDay) ?? null

        return (
          <View key={weekDay} style={styles.day}>
            <Text variant="micro" tone="muted" style={styles.label}>
              {WEEK_DAY_SHORT_LABELS[weekDay]}
            </Text>

            <LetterTile
              letter={letter}
              size="sm"
              variant={letter ? "soft" : "rest"}
            />
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  day: {
    alignItems: "center",
    gap: spacing[1],
  },
  label: {
    fontFamily: fonts.bold,
  },
})
