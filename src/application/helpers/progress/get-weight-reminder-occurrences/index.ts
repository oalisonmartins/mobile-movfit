import { addDays, differenceInCalendarDays, isBefore } from "date-fns"
import { WEIGHT_REMINDER_INTERVAL_DAYS } from "@/application/constants/notifications/weight-reminder"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { getAnchor } from "./get-anchor"
import { GetWeightReminderOccurrencesInput } from "./types"

export function getWeightReminderOccurrences({
  weekDay,
  startsOn,
  count,
  from = nowInTimezone(),
}: GetWeightReminderOccurrencesInput) {
  const anchor = getAnchor({ weekDay, startsOn, from })

  // biome-ignore format: ternário legível
  const elapsedCycles = isBefore(anchor, from)
    ? Math.ceil(differenceInCalendarDays(from, anchor) / WEIGHT_REMINDER_INTERVAL_DAYS)
    : 0

  const candidate = addDays(
    anchor,
    elapsedCycles * WEIGHT_REMINDER_INTERVAL_DAYS,
  )

  // biome-ignore format: ternário legível
  const firstOccurrence = isBefore(candidate, from)
    ? addDays(candidate, WEIGHT_REMINDER_INTERVAL_DAYS)
    : candidate

  return Array.from({ length: count }, (_, position) => {
    return addDays(firstOccurrence, position * WEIGHT_REMINDER_INTERVAL_DAYS)
  })
}
