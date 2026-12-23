import { useQuery } from "@tanstack/react-query"
import { toHistoryKey } from "@/application/adapters/workout"
import { exerciseController } from "@/application/controllers/exercise-controller"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { keys } from "@/application/lib/query/keys"
import type { WorkoutSessionExercise } from "@/shared/contracts/workout"

interface UseGetExerciseProgressionInput {
  exercise: WorkoutSessionExercise
  history: WorkoutSessionExercise[]
  workingTypeIds: string[]
}

export function useGetExerciseProgression({
  exercise,
  history,
  workingTypeIds,
}: UseGetExerciseProgressionInput) {
  const { unitSystem } = useUnitSystem()

  return useQuery({
    queryKey: keys.workouts.progression(
      exercise.workoutExerciseId,
      toHistoryKey(history),
      unitSystem,
    ),
    queryFn: () => {
      return exerciseController.getProgression({
        exercise,
        history,
        workingTypeIds,
        unitSystem,
      })
    },
  })
}
