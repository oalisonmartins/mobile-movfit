import { useQuery } from "@tanstack/react-query"
import { workoutController } from "@/application/controllers/workout-controller"
import { keys } from "@/application/lib/query/keys"
import { isUuid } from "@/shared/helpers/is-uuid"

export function useGetWorkoutPlan(workoutPlanId: string) {
  return useQuery({
    queryKey: keys.workouts.planDetail(workoutPlanId),
    enabled: isUuid(workoutPlanId),
    queryFn: () => {
      return workoutController.getWorkoutPlan(workoutPlanId)
    },
  })
}
