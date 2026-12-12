import { WEEK_DAY_LABELS } from "@/constants/labels"
import { WEEK_DAYS, type WeekDay } from "@/domain/enums/workout"

export const describeRelativeWeekDay = (weekDay: WeekDay, today: WeekDay) => {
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
