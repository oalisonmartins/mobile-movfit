import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/diet"
import { Diet } from "@/types/diet"
import type { DietInput } from "@/types/diet-input"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  diet: Diet
}

export const useCreateDiet = () => {
  return useMutation({
    mutationFn: async (input: DietInput) => {
      try {
        const {
          data: { diet },
        } = await protectedApi.post<ApiResponse>("/diets", input)

        return diet
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: invalidate,
  })
}
