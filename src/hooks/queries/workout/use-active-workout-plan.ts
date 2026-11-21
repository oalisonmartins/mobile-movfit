import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { workoutService } from "@/services/workout-service"

export const useActiveWorkoutPlan = () =>
  useQuery({
    queryKey: keys.workouts.plan(),
    queryFn: workoutService.getActivePlan,
  })
