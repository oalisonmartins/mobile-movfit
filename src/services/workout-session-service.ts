import { protectedApi } from "@/lib/axios/protected-api"
import { useWorkoutHistoryStore } from "@/stores/workout-history"
import type { ExerciseProgression } from "@/types/progression"
import type { WorkoutSession } from "@/types/workout-session"
import { toApiError } from "@/utils/to-api-error"

interface ExerciseProgressionResponse {
  progression: ExerciseProgression
}

export const workoutSessionService = {
  saveCompletedSession: (session: WorkoutSession) => {
    // TODO: enviar a sessão concluída ao back-end quando houver endpoint de sessões
    useWorkoutHistoryStore.getState().add(session)
  },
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
