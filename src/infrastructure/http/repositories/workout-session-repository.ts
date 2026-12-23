import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import { toCreateWorkoutSessionBody } from "@/infrastructure/http/mappers/workout-session/to-create-workout-session-body"
import { toLocalWorkoutSession } from "@/infrastructure/http/mappers/workout-session/to-local-workout-session"
import type { WorkoutSessionsResponse } from "@/infrastructure/http/types/workout-session"
import type {
  WorkoutSessionRepository,
  WorkoutSessionWithUnitSystem,
} from "@/shared/contracts/repositories/workout-session-repository"
import type { WorkoutSession } from "@/shared/contracts/workout"

export class HttpWorkoutSessionRepository implements WorkoutSessionRepository {
  constructor(private readonly api: AxiosInstance) {}

  async getSessions(): Promise<WorkoutSession[]> {
    try {
      const {
        data: { unitSystem, workoutSessions },
      } = await this.api.get<WorkoutSessionsResponse>("/workouts/sessions/me")

      return workoutSessions.map(session => {
        return toLocalWorkoutSession({ session, unitSystem })
      })
    } catch (error) {
      throw toApiError(error)
    }
  }

  async sendSession(input: WorkoutSessionWithUnitSystem): Promise<void> {
    try {
      await this.api.post<void>(
        "/workouts/sessions",
        toCreateWorkoutSessionBody(input),
      )
    } catch (error) {
      throw toApiError(error)
    }
  }
}
