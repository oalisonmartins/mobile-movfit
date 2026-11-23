import { formatApiDate } from "./format-api-date"

const CALENDAR_DAY_LENGTH = 10
const CALENDAR_DAY_PATTERN = "d 'de' MMM 'de' yyyy"

export const formatCalendarDay = (date: string) =>
  formatApiDate(date.slice(0, CALENDAR_DAY_LENGTH), CALENDAR_DAY_PATTERN)
