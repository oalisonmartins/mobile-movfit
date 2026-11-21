import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { workoutService } from "@/services/workout-service"

export const useWorkoutPlan = (workoutPlanId: string) =>
  useQuery({
    queryKey: keys.workouts.planDetail(workoutPlanId),
    enabled: workoutPlanId.length > 0,
    queryFn: () => workoutService.getPlan(workoutPlanId),
  })
