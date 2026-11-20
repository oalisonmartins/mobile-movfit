import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import type { WorkoutDay } from "@/types/workout"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  workoutDays: WorkoutDay[]
}

/** Os dias do plano vêm em uma requisição própria: as respostas de plano só trazem os dados do plano. */
export const useWorkoutPlanDays = (workoutPlanId: string) => {
  return useQuery({
    queryKey: keys.workouts.planDays(workoutPlanId),
    enabled: workoutPlanId.length > 0,
    queryFn: async () => {
      try {
        const {
          data: { workoutDays },
        } = await protectedApi.get<ApiResponse>(
          `/workouts/plans/me/${workoutPlanId}/days`,
        )

        return workoutDays
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
