import { useQuery } from "@tanstack/react-query"
import { buildProgressionMock } from "@/api/mocks/progression"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { keys } from "@/lib/query/keys"
import type { WorkoutSessionExercise } from "@/types/workout-session"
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
