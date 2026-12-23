import { queryOptions, useQuery } from "@tanstack/react-query"
import { workoutController } from "@/application/controllers/workout-controller"
import { keys } from "@/application/lib/query/keys"
import { isUuid } from "@/shared/helpers/is-uuid"

export function workoutPlanDaysOptions(workoutPlanId: string) {
  return queryOptions({
    queryKey: keys.workouts.planDays(workoutPlanId),
    queryFn: () => {
      return workoutController.getWorkoutPlanDays(workoutPlanId)
    },
  })
}

export function useGetWorkoutPlanDays(workoutPlanId: string) {
  return useQuery({
    ...workoutPlanDaysOptions(workoutPlanId),
    enabled: isUuid(workoutPlanId),
  })
}
