import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/workout"
import type { SerializedWorkoutPlan } from "@/types/workout"
import type { UpdateWorkoutPlanInput } from "@/types/workout-plan-input"
import { toApiError } from "@/utils/to-api-error"
import { parseWorkoutPlan } from "@/utils/workouts/parse-workout-plan"

interface UpdateWorkoutPlanParams {
  workoutPlanId: string
  workoutPlan: UpdateWorkoutPlanInput
}

interface ApiResponse {
  workoutPlan: SerializedWorkoutPlan
}

export const useUpdateWorkoutPlan = () => {
  return useMutation({
    mutationFn: async ({
      workoutPlanId,
      workoutPlan,
    }: UpdateWorkoutPlanParams) => {
      try {
        const {
          data: { workoutPlan: updatedWorkoutPlan },
        } = await protectedApi.put<ApiResponse>(
          `/workouts/plans/me/${workoutPlanId}`,
          workoutPlan,
        )

        return parseWorkoutPlan(updatedWorkoutPlan)
      } catch (error) {
        throw toApiError(error)
      }
    },
    onSuccess: invalidate,
  })
}
