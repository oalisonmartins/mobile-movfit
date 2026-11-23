import { format } from "date-fns"
import { API_DATE_FORMAT } from "@/constants/dates"

export const toLocalCalendarDay = (date: Date) => format(date, API_DATE_FORMAT)
