import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { NutritionEntry } from "@/types/nutrition-entry"
import { toApiError } from "@/utils/to-api-error"

interface Input {
  consumedAt: string
  amountConsumedInGrams: number
  foodId: string
  mealId?: string
  dietId?: string
}

interface ApiResponse {
  nutritionEntry: NutritionEntry
}

export const useCreateNutritionEntry = () => {
  return useMutation({
    mutationFn: async (input: Input) => {
      try {
        const {
          data: { nutritionEntry },
        } = await protectedApi.post<ApiResponse>("/nutrition-entries/me", input)

        return nutritionEntry
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
  })
}
