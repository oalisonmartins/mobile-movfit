import { useQuery } from "@tanstack/react-query"
import { GetWorkoutPlansService } from "@/infrastructure/http/services/workout/get-workout-plans-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useWorkoutPlans = () =>
  useQuery({
    queryKey: keys.workouts.plans(),
    queryFn: () => new GetWorkoutPlansService().execute(),
  })
