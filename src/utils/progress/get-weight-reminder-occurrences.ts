import {
  addDays,
  addSeconds,
  differenceInCalendarDays,
  getISODay,
  isBefore,
} from "date-fns"
import {
  WEIGHT_REMINDER_INTERVAL_DAYS,
  WEIGHT_REMINDER_TIME_IN_SECONDS,
} from "@/constants/notifications/weight-reminder"
import { WEEK_DAYS, type WeekDay } from "@/enums/workout"
import { getNextWeekDayOccurrence } from "@/utils/dates/get-next-week-day-occurrence"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseApiDate } from "@/utils/dates/parse-api-date"

interface GetWeightReminderOccurrencesInput {
  weekDay: WeekDay
  startsOn: string | null
  count: number
  from?: Date
}

const getAnchor = ({
  weekDay,
  startsOn,
  from,
}: Omit<GetWeightReminderOccurrencesInput, "count"> & { from: Date }) => {
  const nextOccurrence = getNextWeekDayOccurrence({
    weekDay,
    timeInSeconds: WEIGHT_REMINDER_TIME_IN_SECONDS,
    from,
  })

  if (!startsOn) return nextOccurrence

  const anchor = addSeconds(
    parseApiDate(startsOn),
    WEIGHT_REMINDER_TIME_IN_SECONDS,
  )

  if (getISODay(anchor) !== WEEK_DAYS.indexOf(weekDay) + 1)
    return nextOccurrence

  return anchor
}

export const getWeightReminderOccurrences = ({
  weekDay,
  startsOn,
  count,
  from = nowInTimezone(),
}: GetWeightReminderOccurrencesInput) => {
  const anchor = getAnchor({ weekDay, startsOn, from })
  const elapsedCycles = isBefore(anchor, from)
    ? Math.ceil(
        differenceInCalendarDays(from, anchor) / WEIGHT_REMINDER_INTERVAL_DAYS,
      )
    : 0
  const candidate = addDays(
    anchor,
    elapsedCycles * WEIGHT_REMINDER_INTERVAL_DAYS,
  )
  const first = isBefore(candidate, from)
    ? addDays(candidate, WEIGHT_REMINDER_INTERVAL_DAYS)
    : candidate

  return Array.from({ length: count }, (_, position) =>
    addDays(first, position * WEIGHT_REMINDER_INTERVAL_DAYS),
  )
}
