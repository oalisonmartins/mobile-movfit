import { WEEK_DAYS } from "@/shared/enums/week-day"
import { getTodayWeekDay } from "./get-today-week-day"

export function getYesterdayWeekDay() {
  const todayPosition = WEEK_DAYS.indexOf(getTodayWeekDay())

  return WEEK_DAYS[(todayPosition - 1 + WEEK_DAYS.length) % WEEK_DAYS.length]
}
