import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { WorkoutPlanSummary } from "@/types/workout"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  workoutPlans: WorkoutPlanSummary[]
}

export const useWorkoutPlans = () => {
  return useQuery({
    queryKey: keys.workouts.plans(),
    queryFn: async () => {
      try {
        // TODO: endpoint GET /workouts/plans/me ainda não existe no backend
        const {
          data: { workoutPlans },
        } = await protectedApi.get<ApiResponse>("/workouts/plans/me")

        return workoutPlans
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
