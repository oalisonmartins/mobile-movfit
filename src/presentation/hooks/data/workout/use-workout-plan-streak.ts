import { useQuery } from "@tanstack/react-query"
import { GetWorkoutPlanStreakService } from "@/infrastructure/http/services/workout/get-workout-plan-streak-service"
import { keys } from "@/infrastructure/lib/query/keys"
import { isUuid } from "@/utils/is-uuid"

interface UseWorkoutPlanStreakInput {
  workoutPlanId: string
  from?: string
  to?: string
  enabled?: boolean
}

export const useWorkoutPlanStreak = ({
  workoutPlanId,
  from,
  to,
  enabled = true,
}: UseWorkoutPlanStreakInput) =>
  useQuery({
    queryKey: keys.workouts.streak(workoutPlanId, from, to),
    enabled: enabled && isUuid(workoutPlanId),
    queryFn: () =>
      new GetWorkoutPlanStreakService().execute({ workoutPlanId, from, to }),
  })
