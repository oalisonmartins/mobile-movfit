import { addYears } from "date-fns"
import { nowInTimezone } from "./now-in-timezone"
import { toApiDate } from "./to-api-date"

export const isWithinNextYears = (apiDate: string, years: number) => {
  const today = nowInTimezone()

  if (
    apiDate > toApiDate(today) &&
    apiDate <= toApiDate(addYears(today, years))
  ) {
    return true
  }

  return false
}
