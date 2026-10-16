import { subDays } from "date-fns"
import { toApiDate } from "./to-api-date"

export const getLast7DaysRange = (toDate: Date) => {
  return {
    start: toApiDate(subDays(toDate, 6)),
    end: toApiDate(toDate),
  }
}
