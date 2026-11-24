import { tz } from "@date-fns/tz"
import { parse } from "date-fns"
import { API_DATE_FORMAT } from "@/constants/dates/formats"
import { getTimezone } from "./get-timezone"

export const parseApiDate = (date: string, timezone = getTimezone()) => {
  const calendarDate = date.slice(0, API_DATE_FORMAT.length)

  return parse(calendarDate, API_DATE_FORMAT, new Date(), {
    in: tz(timezone),
  })
}
