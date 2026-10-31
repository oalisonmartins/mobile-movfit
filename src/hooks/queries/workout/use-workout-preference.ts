import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { WorkoutPreference } from "@/types/workout"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  workoutPreference: WorkoutPreference
}

export const useWorkoutPreference = () => {
  return useQuery({
    queryKey: keys.workouts.preference(),
    queryFn: async () => {
      try {
        const {
          data: { workoutPreference },
        } = await protectedApi.get<ApiResponse>("/workouts/preferences/me")

        return workoutPreference
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}
