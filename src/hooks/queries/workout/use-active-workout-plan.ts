import { useQuery } from "@tanstack/react-query"
import { toApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { WorkoutPlan } from "@/types/workout"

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
