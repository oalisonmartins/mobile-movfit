import { protectedApi } from "@/lib/axios/protected-api"
import type { ExerciseProgression } from "@/types/progression"
import { toApiError } from "@/utils/to-api-error"

interface ExerciseProgressionResponse {
  progression: ExerciseProgression
}

export const workoutSessionService = {
  getExerciseProgression: async (workoutExerciseId: string) => {
    try {
      const {
        data: { progression },
      } = await protectedApi.get<ExerciseProgressionResponse>(
        `/workout-exercises/${workoutExerciseId}/progression`,
      )

      return progression
    } catch (error) {
      throw toApiError(error)
    }
  },
}
