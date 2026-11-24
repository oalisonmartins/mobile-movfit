import { tz } from "@date-fns/tz"
import { format } from "date-fns"
import { getLocale } from "../user/get-locale"
import { getDateFnsLocale } from "./get-date-fns-locale"
import { getTimezone } from "./get-timezone"

export const formatAsFullDate = (date: Date, locale = getLocale()) => {
  const timezone = getTimezone()

  return format(date, "PPPP", {
    locale: getDateFnsLocale(locale),
    in: tz(timezone),
  })
}
