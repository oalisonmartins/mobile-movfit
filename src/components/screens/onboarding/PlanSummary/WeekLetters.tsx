import { StyleSheet, View } from "react-native"
import { LetterTile } from "@/components/common/LetterTile"
import { Text } from "@/components/common/Text"
import { getWeekDayLetters } from "@/components/common/WeekDayPicker"
import { WEEK_DAY_SHORT_LABELS } from "@/constants/labels"
import { fonts, spacing } from "@/constants/theme"
import { WEEK_DAYS, type WeekDay } from "@/enums/workout"

type Props = {
  trainingWeekDays: WeekDay[]
}

export const WeekLetters = ({ trainingWeekDays }: Props) => {
  const lettersByWeekDay = getWeekDayLetters(trainingWeekDays)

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
