import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/diet"
import { Diet } from "@/types/diet"
import { toApiError } from "@/utils/to-api-error"

interface Input {
  name?: string
  meals: {
    name: string
    scheduledTimeInSeconds: number
    foods: { foodId: string; amountInGrams: number }[]
  }[]
}

interface ApiResponse {
  diet: Diet
}

export const useCreateDiet = () => {
  return useMutation({
    mutationFn: async (input: Input) => {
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
