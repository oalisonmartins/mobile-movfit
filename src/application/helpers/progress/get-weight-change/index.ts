import { subDays } from "date-fns"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { CHANGE_WINDOW_IN_DAYS } from "@/domain/constants/progress/weight-change"
import { GetWeightChangeInput } from "./types"

export function getWeightChange({ history, today }: GetWeightChangeInput) {
  const latestWeightLog = history.at(-1)

  if (!latestWeightLog) {
    return null
  }

  const windowStart = toApiDate(subDays(today, CHANGE_WINDOW_IN_DAYS))
  const baselineWeightLog =
    history
      .filter(weightLog => {
        return weightLog.date <= windowStart
      })
      .at(-1) ??
    history.find(weightLog => {
      return weightLog.date >= windowStart
    })

  if (!baselineWeightLog || baselineWeightLog.id === latestWeightLog.id) {
    return null
  }

  return latestWeightLog.weight - baselineWeightLog.weight
}
