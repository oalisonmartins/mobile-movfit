import type { RejectedExercise } from "@/domain/types/rejected-exercise"
import type { RejectedExercisesResponse } from "@/infrastructure/http/types/rejected-exercise"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetRejectedExercisesService {
  async execute(): Promise<RejectedExercise[]> {
    try {
      const {
        data: { rejectedExercises },
      } = await protectedApi.get<RejectedExercisesResponse>(
        "/workouts/me/rejected-exercises",
      )

      return rejectedExercises
    } catch (error) {
      throw toApiError(error)
    }
  }
}
