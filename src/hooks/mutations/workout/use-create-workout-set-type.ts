import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import type { WorkoutSetType } from "@/types/set-type"
import { toApiError } from "@/utils/to-api-error"

interface CreateWorkoutSetTypeInput {
  name: string
}

interface ApiResponse {
  workoutSetType: WorkoutSetType
}

export const useCreateWorkoutSetType = () => {
  return useMutation({
    mutationFn: async (input: CreateWorkoutSetTypeInput) => {
      try {
        const {
          data: { workoutSetType },
        } = await protectedApi.post<ApiResponse>("/workouts/set-types", input)

        return workoutSetType
      } catch (error) {
        throw toApiError(error)
      }
    },
    onSuccess: workoutSetType =>
      queryClient.setQueryData<WorkoutSetType[]>(
        keys.workouts.setTypes(),
        currentSetTypes => [...(currentSetTypes ?? []), workoutSetType],
      ),
  })
}
