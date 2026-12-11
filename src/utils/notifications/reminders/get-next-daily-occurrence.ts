import { addDays, addSeconds, isAfter, startOfDay } from "date-fns"

interface GetNextDailyOccurrenceInput {
  timeInSeconds: number
  isSkippedToday: boolean
  from: Date
}

// Today's slot when it is still ahead and not skipped, otherwise tomorrow's; `from` carries the profile timezone (TZDate).
export const getNextDailyOccurrence = ({
  timeInSeconds,
  isSkippedToday,
  from,
}: GetNextDailyOccurrenceInput) => {
  const today = startOfDay(from)
  const todayAt = addSeconds(today, timeInSeconds)

  if (!isSkippedToday && isAfter(todayAt, from)) {
    return todayAt
  }

  return addSeconds(addDays(today, 1), timeInSeconds)
}
