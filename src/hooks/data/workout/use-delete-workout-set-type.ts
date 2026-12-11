import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { rollback } from "@/lib/query/optimistic/rollback"
import type { Snapshot } from "@/lib/query/optimistic/types"
import { setTypeService } from "@/services/set-type-service"
import type { WorkoutSetType } from "@/types/set-type"

export const useDeleteWorkoutSetType = () =>
  useMutation({
    mutationFn: setTypeService.remove,
    onMutate: async (workoutSetTypeId: string): Promise<Snapshot> => {
      const key = keys.workouts.setTypes()
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<WorkoutSetType[]>(key)

      queryClient.setQueryData<WorkoutSetType[]>(
        key,
        previous?.filter(
          workoutSetType => workoutSetType.id !== workoutSetTypeId,
        ),
      )

      return [[key, previous]]
    },
    onError: (_error, _id, snapshot) => rollback(snapshot),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: keys.workouts.plan() }),
  })
