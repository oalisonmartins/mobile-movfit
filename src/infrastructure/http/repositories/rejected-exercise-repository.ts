import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type {
  RejectedExerciseResponse,
  RejectedExercisesResponse,
} from "@/infrastructure/http/types/rejected-exercise"
import type { RejectedExerciseRepository } from "@/shared/contracts/repositories/rejected-exercise-repository"
import type { RejectedExercise } from "@/shared/contracts/workout"

export class HttpRejectedExerciseRepository
  implements RejectedExerciseRepository
{
  constructor(private readonly api: AxiosInstance) {}

  async getRejectedExercises(): Promise<RejectedExercise[]> {
    try {
      const {
        data: { rejectedExercises },
      } = await this.api.get<RejectedExercisesResponse>(
        "/workouts/me/rejected-exercises",
      )

      return rejectedExercises
    } catch (error) {
      throw toApiError(error)
    }
  }

  async rejectExercise({
    exerciseId,
    name,
  }: Omit<RejectedExercise, "id">): Promise<RejectedExercise> {
    const encodedParamURI = encodeURIComponent(exerciseId)

    try {
      const {
        data: { rejectedExercise },
      } = await this.api.put<RejectedExerciseResponse>(
        `/workouts/me/rejected-exercises/${encodedParamURI}`,
        { name },
      )

      return rejectedExercise
    } catch (error) {
      throw toApiError(error)
    }
  }

  async restoreExercise(exerciseId: string): Promise<string> {
    const encodedParamURI = encodeURIComponent(exerciseId)

    try {
      await this.api.delete<void>(
        `/workouts/me/rejected-exercises/${encodedParamURI}`,
      )

      return exerciseId
    } catch (error) {
      throw toApiError(error)
    }
  }
}
