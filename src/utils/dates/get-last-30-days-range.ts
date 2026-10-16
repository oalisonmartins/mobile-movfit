import { subDays } from "date-fns"
import { toApiDate } from "./to-api-date"

export const getLast30DaysRange = (toDate: Date) => {
  return {
    start: toApiDate(subDays(toDate, 29)),
    end: toApiDate(toDate),
  }
}
