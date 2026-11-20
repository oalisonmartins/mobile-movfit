import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { WorkoutPlanStreak } from "@/types/workout"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  streak: WorkoutPlanStreak
}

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
}: UseWorkoutPlanStreakInput) => {
  return useQuery({
    queryKey: keys.workouts.streak(workoutPlanId, from, to),
    enabled: enabled && workoutPlanId.length > 0,
    queryFn: async () => {
      try {
        const {
          data: { streak },
        } = await protectedApi.get<ApiResponse>(
          `/workouts/plans/me/${workoutPlanId}/streak`,
          {
            params: { from, to },
          },
        )

        return streak
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
