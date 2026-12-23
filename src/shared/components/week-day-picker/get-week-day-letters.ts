import { FIRST_LETTER_CODE } from "@/shared/constants/week-day-picker"
import { WEEK_DAYS, type WeekDay } from "@/shared/enums/week-day"

export function getWeekDayLetters(selectedWeekDays: WeekDay[]) {
  const selectedWeekDaySet = new Set(selectedWeekDays)
  const lettersByWeekDay = new Map<WeekDay, string>()

  for (const weekDay of WEEK_DAYS) {
    if (!selectedWeekDaySet.has(weekDay)) {
      continue
    }

    lettersByWeekDay.set(
      weekDay,
      String.fromCharCode(FIRST_LETTER_CODE + lettersByWeekDay.size),
    )
  }

  return lettersByWeekDay
}
