import type { WorkoutPreference } from "@/domain/types/workout"
import type { WorkoutPreferenceResponse } from "@/infrastructure/http/types/workout"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetWorkoutPreferenceService {
  async execute(): Promise<WorkoutPreference> {
    try {
      const {
        data: { workoutPreference },
      } = await protectedApi.get<WorkoutPreferenceResponse>(
        "/workouts/preferences/me",
      )

      return workoutPreference
    } catch (error) {
      throw toApiError(error)
    }
  }
}
