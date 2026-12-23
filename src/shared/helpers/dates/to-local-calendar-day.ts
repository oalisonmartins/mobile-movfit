import { format } from "date-fns"
import { API_DATE_FORMAT } from "@/shared/constants/date-formats"

export function toLocalCalendarDay(date: Date) {
  return format(date, API_DATE_FORMAT)
}
