import { GetDayStateInput, MonthCalendarDayState } from "./types"

export const getDayState = ({
  date,
  today,
  trainedDates,
}: GetDayStateInput): MonthCalendarDayState => {
  if (trainedDates.has(date)) {
    return "trained"
  }

  if (date === today) {
    return "today"
  }

  if (date > today) {
    return "future"
  }

  return "past"
}
