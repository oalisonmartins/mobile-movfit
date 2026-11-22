import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { workoutService } from "@/services/workout-service"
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
    queryFn: () => workoutService.getStreak({ workoutPlanId, from, to }),
  })
