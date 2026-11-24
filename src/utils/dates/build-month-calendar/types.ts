export type MonthCalendarDayState = "trained" | "today" | "past" | "future"

export type MonthCalendarCell = {
  key: string
  dayNumber: number | null
  date: string | null
  state: MonthCalendarDayState | null
}

export type BuildMonthCalendarInput = {
  month: Date
  trainedDates: Set<string>
  today: string
}

export type GetDayStateInput = {
  date: string
  today: string
  trainedDates: Set<string>
}
