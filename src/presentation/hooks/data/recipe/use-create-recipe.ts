import { useMutation } from "@tanstack/react-query"
import type { RecipeInput } from "@/domain/types/recipe"
import { CreateRecipeService } from "@/infrastructure/http/services/recipe/create-recipe-service"
import { invalidate } from "@/infrastructure/lib/query/optimistic/recipe"

export const useCreateRecipe = () =>
  useMutation({
    mutationFn: (input: RecipeInput) =>
      new CreateRecipeService().execute(input),
    onSuccess: invalidate,
  })
