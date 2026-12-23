import { INPUT_DATE_FORMAT } from "@/shared/constants/date-formats"
import { CALENDAR_DAY_LENGTH } from "@/shared/constants/dates/calendar"
import { formatApiDate } from "./format-api-date"

export function toInputDate(date: string) {
  return formatApiDate(date.slice(0, CALENDAR_DAY_LENGTH), INPUT_DATE_FORMAT)
}
