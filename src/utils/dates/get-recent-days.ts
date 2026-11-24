import { subDays } from "date-fns"
import { nowInTimezone } from "./now-in-timezone"

export const getRecentDays = (count: number, today: Date = nowInTimezone()) => {
  return Array.from({ length: count }, (_, index) =>
    subDays(today, count - 1 - index),
  )
}
