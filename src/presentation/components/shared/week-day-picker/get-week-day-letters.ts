import { FIRST_LETTER_CODE } from "@/constants/week-day-picker"
import { WEEK_DAYS, type WeekDay } from "@/domain/enums/workout"

export const getWeekDayLetters = (selectedWeekDays: WeekDay[]) => {
  const selectedWeekDaySet = new Set(selectedWeekDays)
  const lettersByWeekDay = new Map<WeekDay, string>()

  for (const weekDay of WEEK_DAYS) {
    if (!selectedWeekDaySet.has(weekDay)) continue

    lettersByWeekDay.set(
      weekDay,
      String.fromCharCode(FIRST_LETTER_CODE + lettersByWeekDay.size),
    )
  }

  return lettersByWeekDay
}
