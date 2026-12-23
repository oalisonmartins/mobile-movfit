import { subDays } from "date-fns"
import { nowInTimezone } from "./now-in-timezone"

export function getRecentDays(count: number, today: Date = nowInTimezone()) {
  return Array.from({ length: count }, (_, index) => {
    return subDays(today, count - 1 - index)
  })
}
