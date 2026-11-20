import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import type { WorkoutSetType } from "@/types/set-type"
import { toApiError } from "@/utils/to-api-error"

export const useDeleteWorkoutSetType = () => {
  return useMutation({
    mutationFn: async (workoutSetTypeId: string) => {
      try {
        await protectedApi.delete(`/workouts/set-types/${workoutSetTypeId}`)

        return workoutSetTypeId
      } catch (error) {
        throw toApiError(error)
      }
    },
    onSuccess: workoutSetTypeId => {
      queryClient.setQueryData<WorkoutSetType[]>(
        keys.workouts.setTypes(),
        currentSetTypes =>
          currentSetTypes?.filter(
            workoutSetType => workoutSetType.id !== workoutSetTypeId,
          ),
      )
      queryClient.invalidateQueries({ queryKey: keys.workouts.plan() })
    },
  })
}
