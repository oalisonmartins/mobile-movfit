import { useQuery } from "@tanstack/react-query"
import { GetWorkoutPlanService } from "@/infrastructure/http/services/workout/get-workout-plan-service"
import { keys } from "@/infrastructure/lib/query/keys"
import { isUuid } from "@/utils/is-uuid"

export const useWorkoutPlan = (workoutPlanId: string) =>
  useQuery({
    queryKey: keys.workouts.planDetail(workoutPlanId),
    enabled: isUuid(workoutPlanId),
    queryFn: () => new GetWorkoutPlanService().execute(workoutPlanId),
  })
