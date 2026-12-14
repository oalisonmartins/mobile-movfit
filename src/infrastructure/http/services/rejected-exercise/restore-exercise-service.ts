import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class RestoreExerciseService {
  async execute(exerciseId: string): Promise<string> {
    const encodedParamURI = encodeURIComponent(exerciseId)

    try {
      await protectedApi.delete<void>(
        `/workouts/me/rejected-exercises/${encodedParamURI}`,
      )

      return exerciseId
    } catch (error) {
      throw toApiError(error)
    }
  }
}
