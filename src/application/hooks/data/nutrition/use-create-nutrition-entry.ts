import { useMutation } from "@tanstack/react-query"
import { nutritionController } from "@/application/controllers/nutrition-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import type { CreateNutritionEntryInput } from "@/shared/contracts/inputs/nutrition"

export function useCreateNutritionEntry() {
  return useMutation({
    mutationFn: (input: CreateNutritionEntryInput) => {
      return nutritionController.createNutritionEntry(input)
    },
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: keys.nutritions.all() })
    },
  })
}
