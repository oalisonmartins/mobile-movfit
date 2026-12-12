import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class DeleteWorkoutSetTypeService {
  async execute(workoutSetTypeId: string): Promise<string> {
    try {
      await protectedApi.delete<void>(`/workouts/set-types/${workoutSetTypeId}`)

      return workoutSetTypeId
    } catch (error) {
      throw toApiError(error)
    }
  }
}
