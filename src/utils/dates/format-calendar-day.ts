import {
  CALENDAR_DAY_LENGTH,
  CALENDAR_DAY_PATTERN,
} from "@/constants/dates/calendar"
import { formatApiDate } from "./format-api-date"

export const formatCalendarDay = (date: string) => {
  return formatApiDate(date.slice(0, CALENDAR_DAY_LENGTH), CALENDAR_DAY_PATTERN)
}
