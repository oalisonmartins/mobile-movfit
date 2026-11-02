import { useQuery } from "@tanstack/react-query"
import { buildProgressionMock } from "@/api/mocks/progression"
import { USE_PROGRESSION_MOCKS } from "@/constants/progression"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { ExerciseProgression } from "@/types/progression"
import type { WorkoutSessionExercise } from "@/types/workout-session"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  progression: ExerciseProgression
}

interface UseExerciseProgressionInput {
  exercise: WorkoutSessionExercise
  history: WorkoutSessionExercise[]
  workingTypeIds: string[]
}

const toHistoryKey = (history: WorkoutSessionExercise[]) =>
  history.map(item => item.sets.map(workoutSet => `${workoutSet.weightInKg}x${workoutSet.reps}`).join(",")).join("|")

export const useExerciseProgression = ({ exercise, history, workingTypeIds }: UseExerciseProgressionInput) => {
  return useQuery({
    queryKey: keys.workouts.progression(exercise.workoutExerciseId, toHistoryKey(history)),
    queryFn: async () => {
      if (USE_PROGRESSION_MOCKS) return buildProgressionMock({ exercise, history, workingTypeIds })

      try {
        const {
          data: { progression },
        } = await protectedApi.get<ApiResponse>(`/workout-exercises/${exercise.workoutExerciseId}/progression`)

        return progression
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}
