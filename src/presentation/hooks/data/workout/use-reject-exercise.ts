import { useMutation } from "@tanstack/react-query"
import type { RejectedExercise } from "@/domain/types/rejected-exercise"
import { RejectExerciseService } from "@/infrastructure/http/services/rejected-exercise/reject-exercise-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import { rollback } from "@/infrastructure/lib/query/optimistic/rollback"
import type { Snapshot } from "@/infrastructure/lib/query/optimistic/types"

type RejectExerciseInput = Omit<RejectedExercise, "id">

export const useRejectExercise = () =>
  useMutation({
    mutationFn: (input: RejectExerciseInput) =>
      new RejectExerciseService().execute(input),
    onMutate: async (input: RejectExerciseInput): Promise<Snapshot> => {
      const key = keys.workouts.rejectedExercises()
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<RejectedExercise[]>(key)

      queryClient.setQueryData<RejectedExercise[]>(key, [
        ...(previous ?? []).filter(
          rejectedExercise => rejectedExercise.exerciseId !== input.exerciseId,
        ),
        { ...input, id: input.exerciseId },
      ])

      return [[key, previous]]
    },
    onError: (_error, _input, snapshot) => rollback(snapshot),
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: keys.workouts.rejectedExercises(),
      }),
  })
