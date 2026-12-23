import { addSeconds, addWeeks, isAfter, setISODay, startOfDay } from "date-fns"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { WEEK_DAYS } from "@/shared/enums/week-day"
import { GetNextWeekDayOccurrenceInput } from "./types"

export function getNextWeekDayOccurrence({
  weekDay,
  timeInSeconds,
  from = nowInTimezone(),
}: GetNextWeekDayOccurrenceInput) {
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
