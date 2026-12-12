import { useMutation } from "@tanstack/react-query"
import type { WorkoutSetType } from "@/domain/types/set-type"
import { DeleteWorkoutSetTypeService } from "@/infrastructure/http/services/set-type/delete-workout-set-type-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import { rollback } from "@/infrastructure/lib/query/optimistic/rollback"
import type { Snapshot } from "@/infrastructure/lib/query/optimistic/types"

export const useDeleteWorkoutSetType = () =>
  useMutation({
    mutationFn: (input: string) =>
      new DeleteWorkoutSetTypeService().execute(input),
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
