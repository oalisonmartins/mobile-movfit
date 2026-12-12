import { toLocalWorkoutSession } from "@/infrastructure/http/mappers/workout-session/to-local-workout-session"
import type { WorkoutSessionsResponse } from "@/infrastructure/http/types/workout-session"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { useWorkoutHistory } from "@/presentation/stores/workout-history"
import { toApiError } from "@/utils/api/to-api-error"

export class PullWorkoutSessionHistoryService {
  async execute(): Promise<void> {
    try {
      const {
        data: { unitSystem, workoutSessions },
      } = await protectedApi.get<WorkoutSessionsResponse>(
        "/workouts/sessions/me",
      )

      useWorkoutHistory
        .getState()
        .actions.merge(
          workoutSessions.map(session =>
            toLocalWorkoutSession({ session, unitSystem }),
          ),
        )
    } catch (error) {
      throw toApiError(error)
    }
  }
}
