import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { SerializedWorkoutPlan } from "@/types/workout"
import { toApiError } from "@/utils/to-api-error"
import { parseWorkoutPlan } from "@/utils/workouts/parse-workout-plan"

interface ApiResponse {
  workoutPlans: SerializedWorkoutPlan[]
}

export const useWorkoutPlans = () => {
  return useQuery({
    queryKey: keys.workouts.plans(),
    queryFn: async () => {
      try {
        const {
          data: { workoutPlans },
        } = await protectedApi.get<ApiResponse>("/workouts/plans/me")

        return workoutPlans.map(parseWorkoutPlan)
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
