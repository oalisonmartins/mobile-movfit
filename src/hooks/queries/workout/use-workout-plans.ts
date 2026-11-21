import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { workoutService } from "@/services/workout-service"

export const useWorkoutPlans = () =>
  useQuery({
    queryKey: keys.workouts.plans(),
    queryFn: workoutService.getPlans,
  })
