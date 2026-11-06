import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { SerializedWorkoutPlan, WorkoutPlan } from "@/types/workout"
import { toApiError } from "@/utils/to-api-error"
import { parseWorkoutPlan } from "@/utils/workouts/parse-workout-plan"

interface ApiResponse {
  workoutPlans: SerializedWorkoutPlan[]
}

export const useActiveWorkoutPlan = () => {
  return useQuery({
    queryKey: keys.workouts.plan(),
    queryFn: async (): Promise<WorkoutPlan | null> => {
      try {
        const {
          data: { workoutPlans },
        } = await protectedApi.get<ApiResponse>("/workouts/plans/me/active")

        const [activeWorkoutPlan] = workoutPlans

        return activeWorkoutPlan ? parseWorkoutPlan(activeWorkoutPlan) : null
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}
