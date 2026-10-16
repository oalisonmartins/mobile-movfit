import { WEEK_DAYS } from "@/enums/workout"
import { getWeekDayIndex } from "../dates/get-week-day-index"

export const getTodayWeekDay = () => {
  return WEEK_DAYS[getWeekDayIndex()]
}
