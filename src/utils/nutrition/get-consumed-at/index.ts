import { addSeconds } from "date-fns"
import { NOON_IN_SECONDS } from "@/constants/nutrition/consumed-at"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { GetConsumedAtInput } from "./types"

export const getConsumedAt = ({
  date,
  isToday,
  scheduledTimeInSeconds,
}: GetConsumedAtInput) => {
  if (isToday) {
    return new Date().toISOString()
  }

  const consumedAt = addSeconds(
    parseApiDate(date),
    scheduledTimeInSeconds ?? NOON_IN_SECONDS,
  )

  return new Date(consumedAt.getTime()).toISOString()
}
