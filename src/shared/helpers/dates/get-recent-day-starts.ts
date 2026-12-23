import { startOfDay, subDays } from "date-fns"

export function getRecentDayStarts(count: number, now = new Date()) {
  const today = startOfDay(now)

  return Array.from({ length: count }, (_, index) => {
    return subDays(today, count - 1 - index)
  })
}
