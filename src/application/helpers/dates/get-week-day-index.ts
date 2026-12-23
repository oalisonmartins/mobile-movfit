import { getISODay } from "date-fns"
import { nowInTimezone } from "./now-in-timezone"

export function getWeekDayIndex(date: Date = nowInTimezone()) {
  return getISODay(date) - 1
}
