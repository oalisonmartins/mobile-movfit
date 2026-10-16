import { useMutation } from "@tanstack/react-query"
import { toApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/profile"
import { DietPreference, UpdateDietPreferenceInput } from "@/types/diet"

interface ApiResponse {
  dietPreference: DietPreference
}

export const useUpdateDietPreference = () => {
  return useMutation({
    mutationFn: async (input: UpdateDietPreferenceInput) => {
      try {
        const {
          data: { dietPreference },
        } = await protectedApi.patch<ApiResponse>("/diet-preferences/me", input)

        return dietPreference
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: invalidate,
  })
}
