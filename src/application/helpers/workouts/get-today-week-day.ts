import { getWeekDayIndex } from "@/application/helpers/dates/get-week-day-index"
import { WEEK_DAYS } from "@/shared/enums/week-day"

export function getTodayWeekDay() {
  return WEEK_DAYS[getWeekDayIndex()]
}
