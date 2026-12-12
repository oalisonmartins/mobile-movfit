import type { WorkoutPlan } from "@/domain/types/workout"
import type { WorkoutPlanPageResponse } from "@/infrastructure/http/types/workout"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { fetchAllPages } from "@/utils/api/fetch-all-pages"
import { toApiError } from "@/utils/api/to-api-error"
import { parseWorkoutPlan } from "@/utils/workouts/parse-workout-plan"

export class GetWorkoutPlansService {
  async execute(): Promise<WorkoutPlan[]> {
    try {
      const pages = await fetchAllPages(async params => {
        const { data } = await protectedApi.get<WorkoutPlanPageResponse>(
          "/workouts/plans/me",
          { params },
        )

        return data
      })

      return pages.flatMap(page => page.workoutPlans).map(parseWorkoutPlan)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
