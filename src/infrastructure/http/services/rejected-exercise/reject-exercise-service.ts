import type { RejectedExercise } from "@/domain/types/rejected-exercise"
import type { RejectedExerciseResponse } from "@/infrastructure/http/types/rejected-exercise"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class RejectExerciseService {
  async execute({
    exerciseId,
    name,
  }: Omit<RejectedExercise, "id">): Promise<RejectedExercise> {
    const encodedParamURI = encodeURIComponent(exerciseId)

    try {
      const {
        data: { rejectedExercise },
      } = await protectedApi.put<RejectedExerciseResponse>(
        `/workouts/me/rejected-exercises/${encodedParamURI}`,
        { name },
      )

      return rejectedExercise
    } catch (error) {
      throw toApiError(error)
    }
  }
}
