import { addDays, startOfDay } from "date-fns"
import { nowInTimezone } from "./now-in-timezone"

export function getUpcomingDayStarts(
  count: number,
  from: Date = nowInTimezone(),
) {
  const today = startOfDay(from)

  return Array.from({ length: count }, (_, index) => {
    return addDays(today, index)
  })
}
