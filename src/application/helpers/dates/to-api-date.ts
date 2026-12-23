import { tz } from "@date-fns/tz"
import { format } from "date-fns"
import { getTimezone } from "@/application/helpers/dates/get-timezone"
import { API_DATE_FORMAT } from "@/shared/constants/date-formats"

export function toApiDate(date: Date, timezone = getTimezone()) {
  return format(date, API_DATE_FORMAT, {
    in: tz(timezone),
  })
}
