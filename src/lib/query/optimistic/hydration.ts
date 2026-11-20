import { HydrationProgress } from "@/types/hydration-progress"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { queryClient } from "../client"
import { keys } from "../keys"
import { Snapshot } from "./types"

export const patchProgress = (delta: number): Snapshot => {
  const key = keys.hydrations.progress(toApiDate(nowInTimezone()))
  const previous = queryClient.getQueryData<HydrationProgress>(key)

  if (previous) {
    const consumed = Math.max(0, previous.totalConsumed.amount + delta)
    const target = previous.targetConsumption || 1

    queryClient.setQueryData<HydrationProgress>(key, {
      ...previous,
      totalConsumed: {
        amount: consumed,
        inPercentage: consumed / target,
      },
      totalRemaining: {
        amount: Math.max(0, target - consumed),
        inPercentage: Math.max(0, 1 - consumed / target),
      },
    })
  }

  return [[key, previous]]
}

export const invalidate = () => {
  return queryClient.invalidateQueries({ queryKey: keys.hydrations.all() })
}
