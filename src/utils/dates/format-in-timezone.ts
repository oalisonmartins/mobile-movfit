import { tz } from "@date-fns/tz"
import { format } from "date-fns"
import { getDateFnsLocale } from "./get-date-fns-locale"
import { getTimezone } from "./get-timezone"

export const formatInTimezone = (date: Date, pattern: string) => {
  return format(date, pattern, {
    locale: getDateFnsLocale(),
    in: tz(getTimezone()),
  })
}
