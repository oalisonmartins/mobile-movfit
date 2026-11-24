import { getISODay } from "date-fns"
import { nowInTimezone } from "./now-in-timezone"

export const getWeekDayIndex = (date: Date = nowInTimezone()) => {
  return getISODay(date) - 1
}
