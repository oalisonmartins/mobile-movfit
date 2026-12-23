import { tz } from "@date-fns/tz"
import { parse } from "date-fns"
import { getTimezone } from "@/application/helpers/dates/get-timezone"
import { API_DATE_FORMAT } from "@/shared/constants/date-formats"

export function parseApiDate(date: string, timezone = getTimezone()) {
  const calendarDate = date.slice(0, API_DATE_FORMAT.length)

  return parse(calendarDate, API_DATE_FORMAT, new Date(), {
    in: tz(timezone),
  })
}
