import { tz } from "@date-fns/tz"
import { format } from "date-fns"
import { API_DATE_FORMAT } from "@/constants/dates/formats"
import { getTimezone } from "./get-timezone"

export const toApiDate = (date: Date, timezone = getTimezone()) => {
  return format(date, API_DATE_FORMAT, {
    in: tz(timezone),
  })
}
