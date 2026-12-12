import type { WorkoutPlan } from "@/domain/types/workout"
import type { WorkoutPlanResponse } from "@/infrastructure/http/types/workout"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"
import { parseWorkoutPlan } from "@/utils/workouts/parse-workout-plan"

export class GetWorkoutPlanService {
  async execute(workoutPlanId: string): Promise<WorkoutPlan> {
    try {
      const {
        data: { workoutPlan },
      } = await protectedApi.get<WorkoutPlanResponse>(
        `/workouts/plans/me/${workoutPlanId}`,
      )

      return parseWorkoutPlan(workoutPlan)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
