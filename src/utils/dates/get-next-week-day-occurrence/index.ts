import { addSeconds, addWeeks, isAfter, setISODay, startOfDay } from "date-fns"
import { WEEK_DAYS } from "@/domain/enums/workout"
import { nowInTimezone } from "../now-in-timezone"
import { GetNextWeekDayOccurrenceInput } from "./types"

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

  // biome-ignore format: ternário legível
  return isAfter(occurrence, from) 
    ? occurrence 
    : addWeeks(occurrence, 1)
}
