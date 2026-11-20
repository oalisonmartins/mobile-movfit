import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { useNutritionProgress } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { useWeightEvolution } from "@/hooks/queries/weight/use-weight-evolution"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { getLast30DaysRange } from "@/utils/dates/get-last-30-days-range"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"

export const useDashboard = () => {
  const today = nowInTimezone()
  const month = getLast30DaysRange(today)
  const formattedToday = toApiDate(today)

  const nutrition = useNutritionProgress(formattedToday)
  const water = useHydrationProgress(formattedToday)
  const weight = useWeightEvolution(month.start, month.end)
  const plan = useActiveWorkoutPlan()
  const planDays = useWorkoutPlanDays(plan.data?.id ?? "")

  const queries = [nutrition, water, weight, plan, planDays]

  const isPending = queries.some(query => query.isLoading)
  const error = queries.find(query => query.isError)?.error
  const isRefetching = queries.some(query => query.isRefetching)

  const refetchAll = () => {
    for (const query of queries) {
      query.refetch()
    }
  }

  return {
    isPending,
    error,
    isRefetching,
    refetchAll,
  }
}
