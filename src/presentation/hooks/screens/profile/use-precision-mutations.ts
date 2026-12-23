import { useUpdateProfile } from "@/application/hooks/data/profile/use-update-profile"
import { useUpdateWorkoutPreference } from "@/application/hooks/data/workout/use-update-workout-preference"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"
import type { UpdateWorkoutPreferenceInput } from "@/shared/contracts/inputs/workout"
import type { PrecisionProfileInput } from "@/shared/contracts/profile"
import { toast } from "@/shared/lib/toast"

export function usePrecisionMutations(onSaved: () => void) {
  const profile = useUpdateProfile()
  const workout = useUpdateWorkoutPreference()
  const isSaving = profile.isPending || workout.isPending

  const callbacks = {
    onSuccess: () => {
      onSaved()
      toast.success(PRECISION_COPY.saved)
    },
    onError: () => {
      return toast.error(PRECISION_COPY.saveError)
    },
  }

  function saveProfile(input: PrecisionProfileInput) {
    if (!isSaving) {
      profile.mutate(input, callbacks)
    }
  }

  function saveWorkout(input: UpdateWorkoutPreferenceInput) {
    if (!isSaving) {
      workout.mutate(input, callbacks)
    }
  }

  return { isSaving, saveProfile, saveWorkout }
}
