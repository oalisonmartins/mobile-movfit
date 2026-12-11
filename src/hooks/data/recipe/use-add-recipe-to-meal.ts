import { useMutation } from "@tanstack/react-query"
import { invalidate } from "@/lib/query/optimistic/recipe"
import { recipeService } from "@/services/recipe-service"

export const useAddRecipeToMeal = () =>
  useMutation({
    mutationFn: recipeService.addToMeal,
    onSuccess: invalidate,
  })
