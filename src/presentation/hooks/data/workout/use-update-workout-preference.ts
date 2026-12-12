import { useMutation } from "@tanstack/react-query"
import { UpdateWorkoutPreferenceService } from "@/infrastructure/http/services/workout/update-workout-preference-service"
import type { UpdateWorkoutPreferenceInput } from "@/infrastructure/http/types/workout"
import { invalidate } from "@/infrastructure/lib/query/optimistic/profile"

export const useUpdateWorkoutPreference = () => {
  return useMutation({
    mutationFn: (input: UpdateWorkoutPreferenceInput) =>
      new UpdateWorkoutPreferenceService().execute(input),
    onSuccess: invalidate,
  })
}
