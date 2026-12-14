import { useMutation } from "@tanstack/react-query"
import type { RejectedExercise } from "@/domain/types/rejected-exercise"
import { RestoreExerciseService } from "@/infrastructure/http/services/rejected-exercise/restore-exercise-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import { rollback } from "@/infrastructure/lib/query/optimistic/rollback"
import type { Snapshot } from "@/infrastructure/lib/query/optimistic/types"

export const useRestoreExercise = () =>
  useMutation({
    mutationFn: (exerciseId: string) =>
      new RestoreExerciseService().execute(exerciseId),
    onMutate: async (exerciseId: string): Promise<Snapshot> => {
      const key = keys.workouts.rejectedExercises()
      await queryClient.cancelQueries({ queryKey: key })
      const previous = queryClient.getQueryData<RejectedExercise[]>(key)

      queryClient.setQueryData<RejectedExercise[]>(
        key,
        previous?.filter(
          rejectedExercise => rejectedExercise.exerciseId !== exerciseId,
        ),
      )

      return [[key, previous]]
    },
    onError: (_error, _exerciseId, snapshot) => rollback(snapshot),
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: keys.workouts.rejectedExercises(),
      }),
  })
