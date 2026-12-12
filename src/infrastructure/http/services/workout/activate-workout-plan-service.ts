import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class ActivateWorkoutPlanService {
  async execute(workoutPlanId: string): Promise<void> {
    try {
      await protectedApi.put<void>(
        `/workouts/plans/me/${workoutPlanId}/activation`,
      )
    } catch (error) {
      throw toApiError(error)
    }
  }
}
