import { useMutation } from "@tanstack/react-query"
import { recipeController } from "@/application/controllers/recipe-controller"
import { invalidate } from "@/application/lib/query/optimistic/recipe"
import type { MealRecipeInput } from "@/shared/contracts/inputs/recipe"

export function useRemoveRecipeFromMeal() {
  return useMutation({
    mutationFn: (input: MealRecipeInput) => {
      return recipeController.removeRecipeFromMeal(input)
    },
    onSuccess: invalidate,
  })
}
