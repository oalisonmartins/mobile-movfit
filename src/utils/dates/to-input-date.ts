import { CALENDAR_DAY_LENGTH } from "@/constants/dates/calendar"
import { INPUT_DATE_FORMAT } from "@/constants/dates/formats"
import { formatApiDate } from "./format-api-date"

export const toInputDate = (date: string) => {
  return formatApiDate(date.slice(0, CALENDAR_DAY_LENGTH), INPUT_DATE_FORMAT)
}
