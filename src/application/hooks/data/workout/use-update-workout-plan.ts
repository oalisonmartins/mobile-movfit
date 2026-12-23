import { useMutation } from "@tanstack/react-query"
import { workoutController } from "@/application/controllers/workout-controller"
import { invalidate } from "@/application/lib/query/optimistic/workout"
import type { UpdateWorkoutPlanRequest } from "@/shared/contracts/inputs/workout"

export function useUpdateWorkoutPlan() {
  return useMutation({
    mutationFn: (input: UpdateWorkoutPlanRequest) => {
      return workoutController.updateWorkoutPlan(input)
    },
    onSuccess: invalidate,
  })
}
