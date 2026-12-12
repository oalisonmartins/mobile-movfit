import type { WorkoutPlan } from "@/domain/types/workout"
import type {
  UpdateWorkoutPlanServiceInput,
  WorkoutPlanResponse,
} from "@/infrastructure/http/types/workout"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"
import { parseWorkoutPlan } from "@/utils/workouts/parse-workout-plan"

export class UpdateWorkoutPlanService {
  async execute({
    workoutPlanId,
    workoutPlan,
  }: UpdateWorkoutPlanServiceInput): Promise<WorkoutPlan> {
    try {
      const {
        data: { workoutPlan: updatedWorkoutPlan },
      } = await protectedApi.put<WorkoutPlanResponse>(
        `/workouts/plans/me/${workoutPlanId}`,
        workoutPlan,
      )

      return parseWorkoutPlan(updatedWorkoutPlan)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
