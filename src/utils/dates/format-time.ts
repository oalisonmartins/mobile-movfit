import { tz } from "@date-fns/tz"
import { format } from "date-fns"
import { getDateFnsLocale } from "./get-date-fns-locale"
import { getTimezone } from "./get-timezone"

export const formatTime = (date: Date | string) => {
  const timezone = getTimezone()

  return format(date, "p", {
    locale: getDateFnsLocale(),
    in: tz(timezone),
  })
}
