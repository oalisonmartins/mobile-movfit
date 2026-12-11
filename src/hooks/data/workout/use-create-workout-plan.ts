import { useMutation } from "@tanstack/react-query"
import { invalidate } from "@/lib/query/optimistic/workout"
import { workoutService } from "@/services/workout-service"

export const useCreateWorkoutPlan = () =>
  useMutation({
    mutationFn: workoutService.createPlan,
    onSuccess: invalidate,
  })
