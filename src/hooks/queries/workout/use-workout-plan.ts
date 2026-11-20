import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { SerializedWorkoutPlan } from "@/types/workout"
import { toApiError } from "@/utils/to-api-error"
import { parseWorkoutPlan } from "@/utils/workouts/parse-workout-plan"

interface ApiResponse {
  workoutPlan: SerializedWorkoutPlan
}

export const useWorkoutPlan = (workoutPlanId: string) => {
  return useQuery({
    queryKey: keys.workouts.planDetail(workoutPlanId),
    enabled: workoutPlanId.length > 0,
    queryFn: async () => {
      try {
        const {
          data: { workoutPlan },
        } = await protectedApi.get<ApiResponse>(
          `/workouts/plans/me/${workoutPlanId}`,
        )

        return parseWorkoutPlan(workoutPlan)
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
