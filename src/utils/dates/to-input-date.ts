import { INPUT_DATE_FORMAT } from "@/constants/dates"
import { formatApiDate } from "./format-api-date"

const CALENDAR_DAY_LENGTH = 10

export const toInputDate = (date: string) =>
  formatApiDate(date.slice(0, CALENDAR_DAY_LENGTH), INPUT_DATE_FORMAT)
