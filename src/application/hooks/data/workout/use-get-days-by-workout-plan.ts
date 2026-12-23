import { type UseQueryResult, useQueries } from "@tanstack/react-query"
import type { WorkoutDay, WorkoutPlan } from "@/shared/contracts/workout"
import { workoutPlanDaysOptions } from "./use-get-workout-plan-days"

export function useGetDaysByWorkoutPlan<T>(
  plans: WorkoutPlan[],
  combine: (results: UseQueryResult<WorkoutDay[]>[]) => T,
) {
  return useQueries({
    queries: plans.map(plan => {
      return workoutPlanDaysOptions(plan.id)
    }),
    combine,
  })
}
