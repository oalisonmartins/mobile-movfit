import { useQuery } from "@tanstack/react-query"
import type { WorkoutSessionExercise } from "@/domain/types/workout-session"
import { buildProgressionMock } from "@/infrastructure/http/api/mocks/progression"
import { keys } from "@/infrastructure/lib/query/keys"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { toHistoryKey } from "@/utils/workouts/to-history-key"

interface UseExerciseProgressionInput {
  exercise: WorkoutSessionExercise
  history: WorkoutSessionExercise[]
  workingTypeIds: string[]
}

export const useExerciseProgression = ({
  exercise,
  history,
  workingTypeIds,
}: UseExerciseProgressionInput) => {
  const { unitSystem } = useUnitSystem()

  return useQuery({
    queryKey: keys.workouts.progression(
      exercise.workoutExerciseId,
      toHistoryKey(history),
      unitSystem,
    ),
    queryFn: () =>
      buildProgressionMock({
        exercise,
        history,
        workingTypeIds,
        unitSystem,
      }),
  })
}
