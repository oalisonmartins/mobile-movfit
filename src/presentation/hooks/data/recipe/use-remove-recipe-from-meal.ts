import { useMutation } from "@tanstack/react-query"
import { RemoveRecipeFromMealService } from "@/infrastructure/http/services/recipe/remove-recipe-from-meal-service"
import type { MealRecipeInput } from "@/infrastructure/http/types/recipe"
import { invalidate } from "@/infrastructure/lib/query/optimistic/recipe"

export const useRemoveRecipeFromMeal = () =>
  useMutation({
    mutationFn: (input: MealRecipeInput) =>
      new RemoveRecipeFromMealService().execute(input),
    onSuccess: invalidate,
  })
