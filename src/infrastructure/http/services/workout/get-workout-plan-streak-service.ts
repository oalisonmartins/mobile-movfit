import type { WorkoutPlanStreak } from "@/domain/types/workout"
import type {
  GetWorkoutPlanStreakInput,
  WorkoutPlanStreakResponse,
} from "@/infrastructure/http/types/workout"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetWorkoutPlanStreakService {
  async execute({
    workoutPlanId,
    from,
    to,
  }: GetWorkoutPlanStreakInput): Promise<WorkoutPlanStreak> {
    try {
      const {
        data: { streak },
      } = await protectedApi.get<WorkoutPlanStreakResponse>(
        `/workouts/plans/me/${workoutPlanId}/streak`,
        { params: { from, to } },
      )

      return streak
    } catch (error) {
      throw toApiError(error)
    }
  }
}
