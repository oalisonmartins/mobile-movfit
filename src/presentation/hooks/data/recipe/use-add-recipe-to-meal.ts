import { useMutation } from "@tanstack/react-query"
import { AddRecipeToMealService } from "@/infrastructure/http/services/recipe/add-recipe-to-meal-service"
import type { MealRecipeInput } from "@/infrastructure/http/types/recipe"
import { invalidate } from "@/infrastructure/lib/query/optimistic/recipe"

export const useAddRecipeToMeal = () =>
  useMutation({
    mutationFn: (input: MealRecipeInput) =>
      new AddRecipeToMealService().execute(input),
    onSuccess: invalidate,
  })
