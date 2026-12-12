import type { MealRecipeInput } from "@/infrastructure/http/types/recipe"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class AddRecipeToMealService {
  async execute({ mealId, recipeId }: MealRecipeInput): Promise<void> {
    try {
      await protectedApi.post<void>(`/meals/me/${mealId}/recipes`, {
        recipeId,
      })
    } catch (error) {
      throw toApiError(error)
    }
  }
}
