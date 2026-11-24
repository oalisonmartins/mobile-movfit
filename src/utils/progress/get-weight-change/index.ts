import { subDays } from "date-fns"
import { CHANGE_WINDOW_IN_DAYS } from "@/constants/progress/weight-change"
import { toApiDate } from "@/utils/dates/to-api-date"
import { GetWeightChangeInput } from "./types"

export const getWeightChange = ({ history, today }: GetWeightChangeInput) => {
  const latestWeightLog = history.at(-1)

  if (!latestWeightLog) {
    return null
  }

  const windowStart = toApiDate(subDays(today, CHANGE_WINDOW_IN_DAYS))
  const baselineWeightLog =
    history.filter(weightLog => weightLog.date <= windowStart).at(-1) ??
    history.find(weightLog => weightLog.date >= windowStart)

  if (!baselineWeightLog || baselineWeightLog.id === latestWeightLog.id) {
    return null
  }

  return latestWeightLog.weight - baselineWeightLog.weight
}
