import type { WorkoutSetType } from "@/domain/types/set-type"
import type {
  CreateWorkoutSetTypeInput,
  WorkoutSetTypeResponse,
} from "@/infrastructure/http/types/set-type"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class CreateWorkoutSetTypeService {
  async execute(input: CreateWorkoutSetTypeInput): Promise<WorkoutSetType> {
    try {
      const {
        data: { workoutSetType },
      } = await protectedApi.post<WorkoutSetTypeResponse>(
        "/workouts/set-types",
        input,
      )

      return workoutSetType
    } catch (error) {
      throw toApiError(error)
    }
  }
}
