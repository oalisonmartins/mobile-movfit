import { useMutation } from "@tanstack/react-query"
import { setTypeController } from "@/application/controllers/set-type-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { rollback } from "@/application/lib/query/optimistic/rollback"
import type { Snapshot } from "@/application/lib/query/optimistic/types"
import type { WorkoutSetType } from "@/shared/contracts/workout"

export function useDeleteWorkoutSetType() {
  return useMutation({
    mutationFn: (input: string) => {
      return setTypeController.deleteWorkoutSetType(input)
    },
    onMutate: async (workoutSetTypeId: string): Promise<Snapshot> => {
      const key = keys.workouts.setTypes()
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<WorkoutSetType[]>(key)

      queryClient.setQueryData<WorkoutSetType[]>(
        key,
        previous?.filter(workoutSetType => {
          return workoutSetType.id !== workoutSetTypeId
        }),
      )

      return [[key, previous]]
    },
    onError: (_error, _id, snapshot) => {
      rollback(snapshot)
    },
    onSettled: () => {
      return queryClient.invalidateQueries({ queryKey: keys.workouts.plan() })
    },
  })
}
