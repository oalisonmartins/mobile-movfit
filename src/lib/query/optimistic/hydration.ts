import { HydrationProgress } from "@/types/hydration-progress"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { queryClient } from "../client"
import { keys } from "../keys"
import { Snapshot } from "./types"

export const patchProgress = (deltaMl: number): Snapshot => {
  const key = keys.hydrations.progress(toApiDate(nowInTimezone()))
  const previous = queryClient.getQueryData<HydrationProgress>(key)

  if (previous) {
    const consumed = Math.max(0, previous.totalConsumed.inMl + deltaMl)
    const target = previous.targetConsumptionInMl || 1

    queryClient.setQueryData<HydrationProgress>(key, {
      ...previous,
      totalConsumed: {
        inMl: consumed,
        inPercentage: consumed / target,
      },
      totalRemaining: {
        inMl: Math.max(0, target - consumed),
        inPercentage: Math.max(0, 1 - consumed / target),
      },
    })
  }

  return [[key, previous]]
}

export const invalidate = () => {
  return queryClient.invalidateQueries({ queryKey: keys.hydrations.all() })
}
