import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { WEEK_DAYS, type WeekDay } from "@/enums/workout"
import { Day } from "./Day"
import { getWeekDayLetters } from "./get-week-day-letters"

type Props = {
  selectedWeekDays: WeekDay[]
  onToggle: (weekDay: WeekDay) => void
  accessibilityLabel: string
}

export const WeekDayPicker = ({
  selectedWeekDays,
  onToggle,
  accessibilityLabel,
}: Props) => {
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
