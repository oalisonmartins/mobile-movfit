import { addDays, endOfMonth, getISODay, startOfMonth } from "date-fns"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { DAYS_IN_WEEK } from "@/shared/constants/dates/days-in-week"
import { getDayState } from "./get-day-state"
import { BuildMonthCalendarInput, MonthCalendarCell } from "./types"

export function buildMonthCalendar({
  month,
  trainedDates,
  today,
}: BuildMonthCalendarInput): MonthCalendarCell[] {
  const firstDayOfMonth = startOfMonth(month)
  const lastDayOfMonth = endOfMonth(month)

  const leadingCount = getISODay(firstDayOfMonth) - 1
  const daysCount = lastDayOfMonth.getDate()
  const totalCells =
    Math.ceil((leadingCount + daysCount) / DAYS_IN_WEEK) * DAYS_IN_WEEK

  return Array.from({ length: totalCells }, (_, cellIndex) => {
    const dayNumber = cellIndex - leadingCount + 1

    if (dayNumber < 1 || dayNumber > daysCount) {
      return {
        key: `empty-${cellIndex}`,
        dayNumber: null,
        date: null,
        state: null,
      }
    }

    const date = toApiDate(addDays(firstDayOfMonth, dayNumber - 1))
    const state = getDayState({ date, today, trainedDates })

    return {
      key: date,
      dayNumber,
      date,
      state,
    }
  })
}
