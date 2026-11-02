import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/workout"
import { toApiError } from "@/utils/to-api-error"

export const useActivateWorkoutPlan = () => {
  return useMutation({
    mutationFn: async (workoutPlanId: string) => {
      try {
        // TODO: endpoint PATCH /workouts/plans/:id/activate ainda não existe no backend (desativa o plano atual)
        await protectedApi.patch<void>(`/workouts/plans/${workoutPlanId}/activate`)
      } catch (error) {
        throw toApiError(error)
      }
    },
    onSuccess: invalidate,
  })
}
