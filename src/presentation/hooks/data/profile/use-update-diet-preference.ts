import { useMutation } from "@tanstack/react-query"
import type { UpdateDietPreferenceInput } from "@/domain/types/diet"
import { UpdateDietPreferenceService } from "@/infrastructure/http/services/diet/update-diet-preference-service"
import { invalidate } from "@/infrastructure/lib/query/optimistic/profile"

export const useUpdateDietPreference = () => {
  return useMutation({
    mutationFn: (input: UpdateDietPreferenceInput) =>
      new UpdateDietPreferenceService().execute(input),
    onSuccess: invalidate,
  })
}
