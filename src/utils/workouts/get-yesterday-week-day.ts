import { WEEK_DAYS } from "@/domain/enums/workout"
import { getTodayWeekDay } from "./get-today-week-day"

export const getYesterdayWeekDay = () => {
  const todayPosition = WEEK_DAYS.indexOf(getTodayWeekDay())

  return WEEK_DAYS[(todayPosition - 1 + WEEK_DAYS.length) % WEEK_DAYS.length]
}
