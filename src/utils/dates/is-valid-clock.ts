import { isMatch } from "date-fns"
import { CLOCK_FORMAT } from "@/constants/dates"

export const isValidClock = (value: string) => {
  return value.length === CLOCK_FORMAT.length && isMatch(value, CLOCK_FORMAT)
}
