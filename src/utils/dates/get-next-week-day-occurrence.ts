import { addSeconds, addWeeks, isAfter, setISODay, startOfDay } from "date-fns"
import { WEEK_DAYS, WeekDay } from "@/enums/workout"
import { nowInTimezone } from "./now-in-timezone"

interface GetNextWeekDayOccurrenceInput {
  weekDay: WeekDay
  timeInSeconds: number
  from?: Date
}

export const getNextWeekDayOccurrence = ({
  weekDay,
  timeInSeconds,
  from = nowInTimezone(),
}: GetNextWeekDayOccurrenceInput) => {
  const isoWeekDay = WEEK_DAYS.indexOf(weekDay) + 1
  const occurrence = addSeconds(
    setISODay(startOfDay(from), isoWeekDay),
    timeInSeconds,
  )

  return isAfter(occurrence, from) ? occurrence : addWeeks(occurrence, 1)
}
