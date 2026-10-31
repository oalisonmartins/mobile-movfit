import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { WorkoutPlan } from "@/types/workout"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  workoutPlan: WorkoutPlan | null
}

export const useActiveWorkoutPlan = () => {
  return useQuery({
    queryKey: keys.workouts.plan(),
    queryFn: async () => {
      try {
        const {
          data: { workoutPlan },
        } = await protectedApi.get<ApiResponse>("/workouts/plans/me/active")

        return workoutPlan
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}
