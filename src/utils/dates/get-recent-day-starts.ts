import { startOfDay, subDays } from "date-fns"

export const getRecentDayStarts = (count: number, now = new Date()) => {
  const today = startOfDay(now)

  return Array.from({ length: count }, (_, index) =>
    subDays(today, count - 1 - index),
  )
}
