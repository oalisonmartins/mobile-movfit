import { tz } from "@date-fns/tz"
import { isMatch, parse } from "date-fns"
import { INPUT_DATE_FORMAT } from "@/shared/constants/date-formats"
import { getTimezone } from "./get-timezone"
import { toApiDate } from "./to-api-date"

export function parseInputDate(value: string) {
  const date = value.trim()

  if (
    date.length !== INPUT_DATE_FORMAT.length ||
    !isMatch(date, INPUT_DATE_FORMAT)
  ) {
    return null
  }

  const timezone = getTimezone()

  const parsedDate = parse(date, INPUT_DATE_FORMAT, new Date(), {
    in: tz(timezone),
  })

  return toApiDate(parsedDate, timezone)
}
