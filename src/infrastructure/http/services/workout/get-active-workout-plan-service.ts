import type { WorkoutPlan } from "@/domain/types/workout"
import type { WorkoutPlansResponse } from "@/infrastructure/http/types/workout"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"
import { parseWorkoutPlan } from "@/utils/workouts/parse-workout-plan"

export class GetActiveWorkoutPlanService {
  async execute(): Promise<WorkoutPlan | null> {
    try {
      const {
        data: { workoutPlans },
      } = await protectedApi.get<WorkoutPlansResponse>(
        "/workouts/plans/me/active",
      )
      const [activeWorkoutPlan] = workoutPlans

      return activeWorkoutPlan ? parseWorkoutPlan(activeWorkoutPlan) : null
    } catch (error) {
      throw toApiError(error)
    }
  }
}
