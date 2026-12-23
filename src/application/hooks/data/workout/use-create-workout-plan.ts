import { useMutation } from "@tanstack/react-query"
import { workoutController } from "@/application/controllers/workout-controller"
import { invalidate } from "@/application/lib/query/optimistic/workout"
import type { WorkoutPlanInput } from "@/shared/contracts/workout"

export function useCreateWorkoutPlan() {
  return useMutation({
    mutationFn: (input: WorkoutPlanInput) => {
      return workoutController.createWorkoutPlan(input)
    },
    onSuccess: invalidate,
  })
}
