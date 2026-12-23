import { useMutation } from "@tanstack/react-query"
import { rejectedExerciseController } from "@/application/controllers/rejected-exercise-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { rollback } from "@/application/lib/query/optimistic/rollback"
import type { Snapshot } from "@/application/lib/query/optimistic/types"
import type { RejectedExercise } from "@/shared/contracts/workout"

export function useRestoreExercise() {
  return useMutation({
    mutationFn: (exerciseId: string) => {
      return rejectedExerciseController.restoreExercise(exerciseId)
    },
    onMutate: async (exerciseId: string): Promise<Snapshot> => {
      const key = keys.workouts.rejectedExercises()
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<RejectedExercise[]>(key)

      queryClient.setQueryData<RejectedExercise[]>(
        key,
        previous?.filter(rejectedExercise => {
          return rejectedExercise.exerciseId !== exerciseId
        }),
      )

      return [[key, previous]]
    },
    onError: (_error, _exerciseId, snapshot) => {
      rollback(snapshot)
    },
    onSettled: () => {
      return queryClient.invalidateQueries({
        queryKey: keys.workouts.rejectedExercises(),
      })
    },
  })
}
