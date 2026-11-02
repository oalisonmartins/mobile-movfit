import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { WorkoutSetType } from "@/types/set-type"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  workoutSetTypes: WorkoutSetType[]
}

export const useWorkoutSetTypes = () => {
  return useQuery({
    queryKey: keys.workouts.setTypes(),
    queryFn: async () => {
      try {
        const {
          data: { workoutSetTypes },
        } = await protectedApi.get<ApiResponse>("/workouts/set-types")

        return workoutSetTypes
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
