import { useMutation } from "@tanstack/react-query"
import { workoutController } from "@/application/controllers/workout-controller"
import { invalidate } from "@/application/lib/query/optimistic/profile"
import type { UpdateWorkoutPreferenceInput } from "@/shared/contracts/inputs/workout"

export function useUpdateWorkoutPreference() {
  return useMutation({
    mutationFn: (input: UpdateWorkoutPreferenceInput) => {
      return workoutController.updateWorkoutPreference(input)
    },
    onSuccess: invalidate,
  })
}
