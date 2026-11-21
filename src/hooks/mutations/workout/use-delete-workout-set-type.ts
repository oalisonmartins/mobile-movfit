import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { setTypeService } from "@/services/set-type-service"
import type { WorkoutSetType } from "@/types/set-type"

export const useDeleteWorkoutSetType = () =>
  useMutation({
    mutationFn: setTypeService.remove,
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
