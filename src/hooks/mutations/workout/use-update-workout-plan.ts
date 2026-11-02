import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/workout"
import type { WorkoutPlan } from "@/types/workout"
import type { UpdateWorkoutPlanInput } from "@/types/workout-plan-input"
import { toApiError } from "@/utils/to-api-error"

interface UpdateWorkoutPlanParams {
  workoutPlanId: string
  workoutPlan: UpdateWorkoutPlanInput
}

interface ApiResponse {
  workoutPlan: WorkoutPlan
}

export const useUpdateWorkoutPlan = () => {
  return useMutation({
    mutationFn: async ({ workoutPlanId, workoutPlan }: UpdateWorkoutPlanParams) => {
      try {
        const {
          data: { workoutPlan: updatedWorkoutPlan },
        } = await protectedApi.put<ApiResponse>(`/workouts/plans/${workoutPlanId}`, workoutPlan)

        return updatedWorkoutPlan
      } catch (error) {
        throw toApiError(error)
      }
    },
    onSuccess: invalidate,
  })
}
