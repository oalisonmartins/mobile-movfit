import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { workoutService } from "@/services/workout-service"

export const useWorkoutPlanDays = (workoutPlanId: string) =>
  useQuery({
    queryKey: keys.workouts.planDays(workoutPlanId),
    enabled: workoutPlanId.length > 0,
    queryFn: () => workoutService.getPlanDays(workoutPlanId),
  })
