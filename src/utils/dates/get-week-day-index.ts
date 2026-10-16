import { getISODay } from "date-fns"
import { nowInTimezone } from "./now-in-timezone"

export const getWeekDayIndex = (date = nowInTimezone()) => {
  return getISODay(date) - 1
}
