import { useMutation } from "@tanstack/react-query"
import { dietController } from "@/application/controllers/diet-controller"
import { invalidate } from "@/application/lib/query/optimistic/profile"
import type { UpdateDietPreferenceInput } from "@/shared/contracts/diet"

export function useUpdateDietPreference() {
  return useMutation({
    mutationFn: (input: UpdateDietPreferenceInput) => {
      return dietController.updateDietPreference(input)
    },
    onSuccess: invalidate,
  })
}
