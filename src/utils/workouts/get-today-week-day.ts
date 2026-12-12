import { WEEK_DAYS } from "@/domain/enums/workout"
import { getWeekDayIndex } from "../dates/get-week-day-index"

export const getTodayWeekDay = () => {
  return WEEK_DAYS[getWeekDayIndex()]
}
