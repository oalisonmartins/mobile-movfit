import { TZDate } from "@date-fns/tz"
import { getTimezone } from "@/application/helpers/dates/get-timezone"

export function nowInTimezone(timezone = getTimezone()) {
  return new TZDate(new Date(), timezone)
}
