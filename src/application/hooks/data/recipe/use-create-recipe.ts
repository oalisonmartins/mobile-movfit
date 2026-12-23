import { useMutation } from "@tanstack/react-query"
import { recipeController } from "@/application/controllers/recipe-controller"
import { invalidate } from "@/application/lib/query/optimistic/recipe"
import type { RecipeInput } from "@/shared/contracts/recipe"

export function useCreateRecipe() {
  return useMutation({
    mutationFn: (input: RecipeInput) => {
      return recipeController.createRecipe(input)
    },
    onSuccess: invalidate,
  })
}
