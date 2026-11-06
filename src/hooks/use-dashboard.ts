import { useWeightEvolution } from "@/hooks/queries/weight/use-weight-evolution"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { getLast30DaysRange } from "@/utils/dates/get-last-30-days-range"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { useCreateHydrationEntry } from "./mutations/hydration/use-create-hydration-entry"
import { useHydrationProgress } from "./queries/hydration/use-hydration-progress"
import { useNutritionProgress } from "./queries/nutrition/use-nutrition-progress"

export const useDashboard = () => {
  const today = nowInTimezone()
  const month = getLast30DaysRange(today)
  const formattedToday = toApiDate(today)

  const nutrition = useNutritionProgress(formattedToday)
  const water = useHydrationProgress(formattedToday)

  const weight = useWeightEvolution(month.start, month.end)
  const plan = useActiveWorkoutPlan()
  const planDays = useWorkoutPlanDays(plan.data?.id ?? "")
  const addWater = useCreateHydrationEntry()

  const queries = [nutrition, water, weight, plan, planDays]

  // `planDays` fica desabilitada até o plano ativo chegar, e uma query desabilitada permanece `isPending`.
  const isPending = queries.some(query => query.isLoading)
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
      weight,
      plan,
      planDays,
    },
  }
}
