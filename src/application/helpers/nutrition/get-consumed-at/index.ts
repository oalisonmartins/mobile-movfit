import { addSeconds } from "date-fns"
import { parseApiDate } from "@/application/helpers/dates/parse-api-date"
import { NOON_IN_SECONDS } from "@/domain/constants/nutrition/consumed-at"
import { GetConsumedAtInput } from "./types"

export function getConsumedAt({
  date,
  isToday,
  scheduledTimeInSeconds,
}: GetConsumedAtInput) {
  if (isToday) {
    return new Date().toISOString()
  }

  const consumedAt = addSeconds(
    parseApiDate(date),
    scheduledTimeInSeconds ?? NOON_IN_SECONDS,
  )

  return new Date(consumedAt.getTime()).toISOString()
}
