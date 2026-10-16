import { format } from "date-fns"
import { getDateFnsLocale } from "./get-date-fns-locale"
import { parseApiDate } from "./parse-api-date"

export const formatApiDate = (date: string, pattern: string) => {
  return format(parseApiDate(date), pattern, {
    locale: getDateFnsLocale(),
  })
}
