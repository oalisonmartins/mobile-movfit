import { addSeconds, getISODay } from "date-fns"
import { WEIGHT_REMINDER_TIME_IN_SECONDS } from "@/constants/notifications/weight-reminder"
import { WEEK_DAYS } from "@/domain/enums/workout"
import { getNextWeekDayOccurrence } from "@/utils/dates/get-next-week-day-occurrence"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { GetAnchorInput } from "./types"

export const getAnchor = ({ weekDay, startsOn, from }: GetAnchorInput) => {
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
