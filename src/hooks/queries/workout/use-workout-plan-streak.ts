import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { workoutService } from "@/services/workout-service"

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
    enabled: enabled && workoutPlanId.length > 0,
    queryFn: () => workoutService.getStreak({ workoutPlanId, from, to }),
  })
