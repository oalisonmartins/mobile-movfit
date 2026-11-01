import { TZDate } from "@date-fns/tz"
import { getTimezone } from "./get-timezone"

export const nowInTimezone = (timezone = getTimezone()) => {
  return new TZDate(new Date(), timezone)
}
