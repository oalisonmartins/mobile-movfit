import { isMatch } from "date-fns"
import { CLOCK_FORMAT } from "@/shared/constants/date-formats"

export function isValidClock(value: string) {
  if (value.length === CLOCK_FORMAT.length && isMatch(value, CLOCK_FORMAT)) {
    return true
  }

  return false
}
