import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { NutritionEntry } from "@/types/nutrition-entry"
import { toApiError } from "@/utils/to-api-error"

interface EntryInput {
  consumedAt: string
  amountConsumedInGrams: number
  foodId: string
  mealId?: string
  dietId?: string
}

interface ApiResponse {
  nutritionEntry: NutritionEntry
}

const createEntry = async (input: EntryInput) => {
  const {
    data: { nutritionEntry },
  } = await protectedApi.post<ApiResponse>("/nutrition-entries/me", input)

  return nutritionEntry
}

export const useCreateNutritionEntries = () => {
  return useMutation({
    mutationFn: async (inputs: EntryInput[]) => {
      try {
        return await Promise.all(inputs.map(createEntry))
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
  })
}
