import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { workoutService } from "@/services/workout-service"
import { isUuid } from "@/utils/is-uuid"

export const useWorkoutPlanDays = (workoutPlanId: string) =>
  useQuery({
    queryKey: keys.workouts.planDays(workoutPlanId),
    enabled: isUuid(workoutPlanId),
    queryFn: () => workoutService.getPlanDays(workoutPlanId),
  })
