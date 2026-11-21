import { subDays } from "date-fns"
import type { WeightLog } from "@/types/weight"
import { toApiDate } from "@/utils/dates/to-api-date"

const CHANGE_WINDOW_IN_DAYS = 7

interface GetWeightChangeInput {
  history: WeightLog[]
  today: Date
}

export const getWeightChange = ({ history, today }: GetWeightChangeInput) => {
  const latest = history.at(-1)

  if (!latest) return null

  const windowStart = toApiDate(subDays(today, CHANGE_WINDOW_IN_DAYS))
  const baseline =
    history.filter(record => record.date <= windowStart).at(-1) ??
    history.find(record => record.date >= windowStart)

  if (!baseline || baseline.id === latest.id) return null

  return latest.weight - baseline.weight
}
