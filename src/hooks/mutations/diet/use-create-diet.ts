import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/diet"
import { SerializedDiet } from "@/types/diet"
import type { DietInput } from "@/types/diet-input"
import { parseDiet } from "@/utils/diets/parse-diet"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  diet: SerializedDiet
}

export const useCreateDiet = () => {
  return useMutation({
    mutationFn: async (input: DietInput) => {
      try {
        const {
          data: { diet },
        } = await protectedApi.post<ApiResponse>("/diets", input)

        return parseDiet(diet)
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: invalidate,
  })
}
