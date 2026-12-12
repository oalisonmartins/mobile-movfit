import type { WorkoutDay } from "@/domain/types/workout"
import type { WorkoutDaysResponse } from "@/infrastructure/http/types/workout"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetWorkoutPlanDaysService {
  async execute(workoutPlanId: string): Promise<WorkoutDay[]> {
    try {
      const {
        data: { workoutDays },
      } = await protectedApi.get<WorkoutDaysResponse>(
        `/workouts/plans/me/${workoutPlanId}/days`,
      )

      return workoutDays
    } catch (error) {
      throw toApiError(error)
    }
  }
}
