import { addSeconds } from "date-fns"
import { parseApiDate } from "@/utils/dates/parse-api-date"

const NOON_IN_SECONDS = 12 * 60 * 60

interface GetConsumedAtInput {
  date: string
  isToday: boolean
  scheduledTimeInSeconds?: number
}

export const getConsumedAt = ({
  date,
  isToday,
  scheduledTimeInSeconds,
}: GetConsumedAtInput) => {
  if (isToday) return new Date().toISOString()

  const consumedAt = addSeconds(
    parseApiDate(date),
    scheduledTimeInSeconds ?? NOON_IN_SECONDS,
  )

  return new Date(consumedAt.getTime()).toISOString()
}
