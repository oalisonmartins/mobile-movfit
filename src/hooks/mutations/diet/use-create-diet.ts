import { useMutation } from "@tanstack/react-query"
import { toApiError } from "@/api/errors"
import { DietGoal } from "@/enums/diet"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/diet"
import { Diet } from "@/types/diet"

interface Input {
  name?: string
  goal: DietGoal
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
