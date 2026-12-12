import { useMutation } from "@tanstack/react-query"
import { UpdateRecipeService } from "@/infrastructure/http/services/recipe/update-recipe-service"
import type { UpdateRecipeInput } from "@/infrastructure/http/types/recipe"
import { invalidate } from "@/infrastructure/lib/query/optimistic/recipe"

export const useUpdateRecipe = () =>
  useMutation({
    mutationFn: (input: UpdateRecipeInput) =>
      new UpdateRecipeService().execute(input),
    onSuccess: invalidate,
  })
