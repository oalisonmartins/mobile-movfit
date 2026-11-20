import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/workout"
import { toApiError } from "@/utils/to-api-error"

export const useActivateWorkoutPlan = () => {
  return useMutation({
    mutationFn: async (workoutPlanId: string) => {
      try {
        await protectedApi.patch<void>(
          `/workouts/plans/me/${workoutPlanId}/activate`,
        )
      } catch (error) {
        throw toApiError(error)
      }
    },
    onSuccess: invalidate,
  })
}
