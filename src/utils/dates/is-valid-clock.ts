import { isMatch } from "date-fns"
import { CLOCK_FORMAT } from "@/constants/dates/formats"

export const isValidClock = (value: string) => {
  if (value.length === CLOCK_FORMAT.length && isMatch(value, CLOCK_FORMAT)) {
    return true
  }

  return false
}
