import type { WorkoutPreference } from "@/domain/types/workout"
import type {
  UpdateWorkoutPreferenceInput,
  WorkoutPreferenceResponse,
} from "@/infrastructure/http/types/workout"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class UpdateWorkoutPreferenceService {
  async execute(
    input: UpdateWorkoutPreferenceInput,
  ): Promise<WorkoutPreference> {
    try {
      const {
        data: { workoutPreference },
      } = await protectedApi.patch<WorkoutPreferenceResponse>(
        "/workouts/preferences/me",
        input,
      )

      return workoutPreference
    } catch (error) {
      throw toApiError(error)
    }
  }
}
