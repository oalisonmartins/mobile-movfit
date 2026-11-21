import { useMutation } from "@tanstack/react-query"
import { invalidate } from "@/lib/query/optimistic/profile"
import { workoutService } from "@/services/workout-service"

export const useUpdateWorkoutPreference = () => {
  return useMutation({
    mutationFn: workoutService.updatePreference,
    onSuccess: invalidate,
  })
}
