import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/profile"
import { UpdateDietPreferenceInput } from "@/types/diet"
import { UpdateProfileInput } from "@/types/profile"
import { toApiError } from "@/utils/to-api-error"

interface Input {
  profile: UpdateProfileInput
  dietPreference: UpdateDietPreferenceInput
}

export const useSavePreferences = () => {
  return useMutation({
    mutationFn: async (input: Input) => {
      try {
        await protectedApi.patch<void>("/profiles/me", input.profile)
        await protectedApi.patch<void>(
          "/diet-preferences/me",
          input.dietPreference,
        )
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: invalidate,
  })
}
