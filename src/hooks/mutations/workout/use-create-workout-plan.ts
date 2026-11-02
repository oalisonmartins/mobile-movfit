import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/workout"
import { WorkoutPlan } from "@/types/workout"
import type { WorkoutPlanInput } from "@/types/workout-plan-input"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  workoutPlan: WorkoutPlan
}

export const useCreateWorkoutPlan = () => {
  return useMutation({
    mutationFn: async (input: WorkoutPlanInput) => {
      try {
        const {
          data: { workoutPlan },
        } = await protectedApi.post<ApiResponse>("/workouts/plans", input)

        return workoutPlan
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: invalidate,
  })
}
