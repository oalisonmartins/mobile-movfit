import { WEEK_DAY_LABELS } from "@/shared/constants/week-day-labels"
import { WEEK_DAYS, type WeekDay } from "@/shared/enums/week-day"

export function describeRelativeWeekDay(weekDay: WeekDay, today: WeekDay) {
  const offset =
    (WEEK_DAYS.indexOf(weekDay) - WEEK_DAYS.indexOf(today) + WEEK_DAYS.length) %
    WEEK_DAYS.length

  if (offset === 0) {
    return "hoje"
  }

  if (offset === 1) {
    return "amanhã"
  }

  return WEEK_DAY_LABELS[weekDay].toLowerCase()
}
