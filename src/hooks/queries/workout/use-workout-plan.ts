import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { WorkoutPlanDetail } from "@/types/workout"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  workoutPlan: WorkoutPlanDetail
}

export const useWorkoutPlan = (workoutPlanId: string) => {
  return useQuery({
    queryKey: keys.workouts.planDetail(workoutPlanId),
    enabled: workoutPlanId.length > 0,
    queryFn: async () => {
      try {
        // TODO: endpoint GET /workouts/plans/:id ainda não existe no backend
        const {
          data: { workoutPlan },
        } = await protectedApi.get<ApiResponse>(`/workouts/plans/${workoutPlanId}`)

        return workoutPlan
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
