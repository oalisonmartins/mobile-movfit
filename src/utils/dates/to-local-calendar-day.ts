import { format } from "date-fns"
import { API_DATE_FORMAT } from "@/constants/dates/formats"

export const toLocalCalendarDay = (date: Date) => {
  return format(date, API_DATE_FORMAT)
}
