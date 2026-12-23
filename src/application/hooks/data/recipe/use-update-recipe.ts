import { useMutation } from "@tanstack/react-query"
import { recipeController } from "@/application/controllers/recipe-controller"
import { invalidate } from "@/application/lib/query/optimistic/recipe"
import type { UpdateRecipeInput } from "@/shared/contracts/inputs/recipe"

export function useUpdateRecipe() {
  return useMutation({
    mutationFn: (input: UpdateRecipeInput) => {
      return recipeController.updateRecipe(input)
    },
    onSuccess: invalidate,
  })
}
