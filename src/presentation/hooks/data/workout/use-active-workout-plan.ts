import { useQuery } from "@tanstack/react-query"
import { GetActiveWorkoutPlanService } from "@/infrastructure/http/services/workout/get-active-workout-plan-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useActiveWorkoutPlan = () =>
  useQuery({
    queryKey: keys.workouts.plan(),
    queryFn: () => new GetActiveWorkoutPlanService().execute(),
  })
