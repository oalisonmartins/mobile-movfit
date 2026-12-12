import type { WorkoutPlan } from "@/domain/types/workout"
import type { WorkoutPlanInput } from "@/domain/types/workout-plan-input"
import type { WorkoutPlanResponse } from "@/infrastructure/http/types/workout"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"
import { parseWorkoutPlan } from "@/utils/workouts/parse-workout-plan"

export class CreateWorkoutPlanService {
  async execute(input: WorkoutPlanInput): Promise<WorkoutPlan> {
    try {
      const {
        data: { workoutPlan },
      } = await protectedApi.post<WorkoutPlanResponse>("/workouts/plans", input)

      return parseWorkoutPlan(workoutPlan)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
