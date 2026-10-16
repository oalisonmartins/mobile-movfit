import { useActiveDiet } from "@/hooks/queries/diet/use-active-diet"
import { useWeightEvolution } from "@/hooks/queries/weight/use-weight-evolution"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { getLast7DaysRange } from "@/utils/dates/get-last-7-days-range"
import { getLast30DaysRange } from "@/utils/dates/get-last-30-days-range"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { useCreateHydrationEntry } from "./mutations/hydration/use-create-hydration-entry"
import { useHydrationLogs } from "./queries/hydration/use-hydration-logs"
import { useHydrationProgress } from "./queries/hydration/use-hydration-progress"
import { useNutritionProgress } from "./queries/nutrition/use-nutrition-progress"

export const useDashboard = () => {
  const today = nowInTimezone()
  const week = getLast7DaysRange(today)
  const month = getLast30DaysRange(today)
  const formattedToday = toApiDate(today)

  const nutrition = useNutritionProgress(formattedToday)
  const water = useHydrationProgress(formattedToday)
  const waterLogs = useHydrationLogs(week.start, week.end)

  const weight = useWeightEvolution(month.start, month.end)
  const plan = useActiveWorkoutPlan()
  const diet = useActiveDiet()
  const addWater = useCreateHydrationEntry()

  const queries = [nutrition, water, waterLogs, weight, plan, diet]

  const isPending = queries.some(query => query.isPending)
  const isError = queries.find(query => query.isError)
  const isRefetching = queries.some(query => query.isRefetching)

  const refetchAll = () => {
    for (const query of queries) {
      query.refetch()
    }
  }

  return {
    isPending,
    isError,
    isRefetching,
    refetchAll,
    addWater,
    queries: {
      nutrition,
      water,
      waterLogs,
      weight,
      plan,
      diet,
    },
  }
}
