import { useQuery } from "@tanstack/react-query"
import { GetWorkoutPlanDaysService } from "@/infrastructure/http/services/workout/get-workout-plan-days-service"
import { keys } from "@/infrastructure/lib/query/keys"
import { isUuid } from "@/utils/is-uuid"

export const useWorkoutPlanDays = (workoutPlanId: string) =>
  useQuery({
    queryKey: keys.workouts.planDays(workoutPlanId),
    enabled: isUuid(workoutPlanId),
    queryFn: () => new GetWorkoutPlanDaysService().execute(workoutPlanId),
  })
