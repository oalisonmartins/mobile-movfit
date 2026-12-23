import { useMutation } from "@tanstack/react-query"
import { rejectedExerciseController } from "@/application/controllers/rejected-exercise-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { rollback } from "@/application/lib/query/optimistic/rollback"
import type { Snapshot } from "@/application/lib/query/optimistic/types"
import type { RejectedExercise } from "@/shared/contracts/workout"

type RejectExerciseInput = Omit<RejectedExercise, "id">

export function useRejectExercise() {
  return useMutation({
    mutationFn: (input: RejectExerciseInput) => {
      return rejectedExerciseController.rejectExercise(input)
    },
    onMutate: async (input: RejectExerciseInput): Promise<Snapshot> => {
      const key = keys.workouts.rejectedExercises()
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<RejectedExercise[]>(key)

      queryClient.setQueryData<RejectedExercise[]>(key, [
        ...(previous ?? []).filter(rejectedExercise => {
          return rejectedExercise.exerciseId !== input.exerciseId
        }),
        { ...input, id: input.exerciseId },
      ])

      return [[key, previous]]
    },
    onError: (_error, _input, snapshot) => {
      rollback(snapshot)
    },
    onSettled: () => {
      return queryClient.invalidateQueries({
        queryKey: keys.workouts.rejectedExercises(),
      })
    },
  })
}
