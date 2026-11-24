import { addDays, startOfDay } from "date-fns"
import { nowInTimezone } from "./now-in-timezone"

export const getUpcomingDayStarts = (
  count: number,
  from: Date = nowInTimezone(),
) => {
  const today = startOfDay(from)

  return Array.from({ length: count }, (_, index) => addDays(today, index))
}
