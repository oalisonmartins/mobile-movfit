import { useQuery } from "@tanstack/react-query"
import { buildProgressionMock } from "@/api/mocks/progression"
import { USE_PROGRESSION_MOCKS } from "@/constants/progression"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { keys } from "@/lib/query/keys"
import { workoutSessionService } from "@/services/workout-session-service"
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
    queryFn: async () => {
      if (USE_PROGRESSION_MOCKS)
        return buildProgressionMock({
          exercise,
          history,
          workingTypeIds,
          unitSystem,
        })

      return workoutSessionService.getExerciseProgression(
        exercise.workoutExerciseId,
      )
    },
  })
}
