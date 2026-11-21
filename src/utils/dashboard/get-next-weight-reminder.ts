import type { WeekDay } from "@/enums/workout"
import { getNextWeekDayOccurrence } from "@/utils/dates/get-next-week-day-occurrence"

interface GetNextWeightReminderInput {
  weekDays: WeekDay[]
  timeInSeconds: number
}

export const getNextWeightReminder = ({
  weekDays,
  timeInSeconds,
}: GetNextWeightReminderInput) => {
  const occurrences = weekDays.map(weekDay =>
    getNextWeekDayOccurrence({ weekDay, timeInSeconds }),
  )

  if (occurrences.length === 0) {
    return null
  }

  return occurrences.reduce((earliest, occurrence) =>
    occurrence < earliest ? occurrence : earliest,
  )
}
