import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { workoutService } from "@/services/workout-service"
import { isUuid } from "@/utils/is-uuid"

export const useWorkoutPlan = (workoutPlanId: string) =>
  useQuery({
    queryKey: keys.workouts.planDetail(workoutPlanId),
    enabled: isUuid(workoutPlanId),
    queryFn: () => workoutService.getPlan(workoutPlanId),
  })
