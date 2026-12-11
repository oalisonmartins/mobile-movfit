import { useMutation } from "@tanstack/react-query"
import { invalidate } from "@/lib/query/optimistic/recipe"
import { recipeService } from "@/services/recipe-service"

export const useRemoveRecipeFromMeal = () =>
  useMutation({
    mutationFn: recipeService.removeFromMeal,
    onSuccess: invalidate,
  })
