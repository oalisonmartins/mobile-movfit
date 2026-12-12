import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { WEEK_DAYS, type WeekDay } from "@/domain/enums/workout"
import { Day } from "./day"
import { getWeekDayLetters } from "./get-week-day-letters"

interface WeekDayPickerProps {
  selectedWeekDays: WeekDay[]
  accessibilityLabel: string
  onToggle: (weekDay: WeekDay) => void
}

export const WeekDayPicker = ({
  selectedWeekDays,
  accessibilityLabel,
  onToggle,
}: WeekDayPickerProps) => {
  const lettersByWeekDay = getWeekDayLetters(selectedWeekDays)

  return (
    <View
      accessibilityRole="list"
      accessibilityLabel={accessibilityLabel}
      style={styles.container}
    >
      {WEEK_DAYS.map(weekDay => (
        <Day
          key={weekDay}
          weekDay={weekDay}
          letter={lettersByWeekDay.get(weekDay) ?? null}
          onToggle={onToggle}
        />
      ))}
    </View>
  )
}

export { getWeekDayLetters }

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing[1.5],
  },
})
