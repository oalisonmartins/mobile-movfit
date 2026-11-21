import { addDays, endOfMonth, getISODay, startOfMonth } from "date-fns"
import { toApiDate } from "./to-api-date"

const DAYS_IN_WEEK = 7

export type MonthCalendarDayState = "trained" | "today" | "past" | "future"

export interface MonthCalendarCell {
  key: string
  dayNumber: number | null
  date: string | null
  state: MonthCalendarDayState | null
}

interface BuildMonthCalendarInput {
  month: Date
  trainedDates: Set<string>
  today: string
}

export const buildMonthCalendar = ({
  month,
  trainedDates,
  today,
}: BuildMonthCalendarInput): MonthCalendarCell[] => {
  const firstDay = startOfMonth(month)
  const lastDay = endOfMonth(month)
  const leadingCount = getISODay(firstDay) - 1
  const daysCount = lastDay.getDate()
  const totalCells =
    Math.ceil((leadingCount + daysCount) / DAYS_IN_WEEK) * DAYS_IN_WEEK

  return Array.from({ length: totalCells }, (_, cellIndex) => {
    const dayNumber = cellIndex - leadingCount + 1

    if (dayNumber < 1 || dayNumber > daysCount)
      return {
        key: `empty-${cellIndex}`,
        dayNumber: null,
        date: null,
        state: null,
      }

    const date = toApiDate(addDays(firstDay, dayNumber - 1))
    const state: MonthCalendarDayState = trainedDates.has(date)
      ? "trained"
      : date === today
        ? "today"
        : date > today
          ? "future"
          : "past"

    return { key: date, dayNumber, date, state }
  })
}
