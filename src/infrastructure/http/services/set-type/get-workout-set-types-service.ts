import type { WorkoutSetType } from "@/domain/types/set-type"
import type { WorkoutSetTypesResponse } from "@/infrastructure/http/types/set-type"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetWorkoutSetTypesService {
  async execute(): Promise<WorkoutSetType[]> {
    try {
      const {
        data: { workoutSetTypes },
      } = await protectedApi.get<WorkoutSetTypesResponse>("/workouts/set-types")

      return workoutSetTypes
    } catch (error) {
      throw toApiError(error)
    }
  }
}
