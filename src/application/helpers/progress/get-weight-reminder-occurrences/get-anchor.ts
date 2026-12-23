import { addSeconds, getISODay } from "date-fns"
import { WEIGHT_REMINDER_TIME_IN_SECONDS } from "@/application/constants/notifications/weight-reminder"
import { getNextWeekDayOccurrence } from "@/application/helpers/dates/get-next-week-day-occurrence"
import { parseApiDate } from "@/application/helpers/dates/parse-api-date"
import { WEEK_DAYS } from "@/shared/enums/week-day"
import { GetAnchorInput } from "./types"

export function getAnchor({ weekDay, startsOn, from }: GetAnchorInput) {
  const nextOccurrence = getNextWeekDayOccurrence({
    weekDay,
    timeInSeconds: WEIGHT_REMINDER_TIME_IN_SECONDS,
    from,
  })

  if (!startsOn) {
    return nextOccurrence
  }

  const anchor = addSeconds(
    parseApiDate(startsOn),
    WEIGHT_REMINDER_TIME_IN_SECONDS,
  )

  if (getISODay(anchor) !== WEEK_DAYS.indexOf(weekDay) + 1) {
    return nextOccurrence
  }

  return anchor
}
