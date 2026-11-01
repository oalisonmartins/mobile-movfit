import { tz } from "@date-fns/tz"
import { format } from "date-fns"
import { getLocale } from "../get-locale"
import { getDateFnsLocale } from "./get-date-fns-locale"
import { getTimezone } from "./get-timezone"

export const formatAsShortDate = (date: Date, locale = getLocale()) => {
  return format(date, "EEEE, d MMM", {
    locale: getDateFnsLocale(locale),
    in: tz(getTimezone()),
  })
}
