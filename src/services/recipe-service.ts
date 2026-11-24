import type { UnitSystem } from "@/enums/profile"
import { protectedApi } from "@/lib/axios/protected-api"
import type { Recipe, RecipeInput, RecipesResult } from "@/types/recipe"
import { toApiError } from "@/utils/api/to-api-error"

interface RecipeResponse {
  unitSystem: UnitSystem
  recipe: Recipe
}

interface UpdateRecipeInput {
  recipeId: string
  recipe: Partial<RecipeInput>
}

interface MealRecipeInput {
  mealId: string
  recipeId: string
}

export const recipeService = {
  getAll: async (isArchived = false) => {
    try {
      const { data } = await protectedApi.get<RecipesResult>("/recipes/me", {
        params: isArchived ? { isArchived } : undefined,
      })

      return data
    } catch (error) {
      throw toApiError(error)
    }
  },
  getById: async (recipeId: string) => {
    try {
      const { data } = await protectedApi.get<RecipeResponse>(
        `/recipes/me/${recipeId}`,
      )

      return data
    } catch (error) {
      throw toApiError(error)
    }
  },
  create: async (input: RecipeInput) => {
    try {
      const { data } = await protectedApi.post<RecipeResponse>(
        "/recipes",
        input,
      )

      return data.recipe
    } catch (error) {
      throw toApiError(error)
    }
  },
  update: async ({ recipeId, recipe }: UpdateRecipeInput) => {
    try {
      const { data } = await protectedApi.patch<RecipeResponse>(
        `/recipes/me/${recipeId}`,
        recipe,
      )

      return data.recipe
    } catch (error) {
      throw toApiError(error)
    }
  },
  archive: async (recipeId: string) => {
    try {
      await protectedApi.patch<void>(`/recipes/me/${recipeId}/archive`)
    } catch (error) {
      throw toApiError(error)
    }
  },
  unarchive: async (recipeId: string) => {
    try {
      await protectedApi.patch<void>(`/recipes/me/${recipeId}/unarchive`)
    } catch (error) {
      throw toApiError(error)
    }
  },
  remove: async (recipeId: string) => {
    try {
      await protectedApi.delete<void>(`/recipes/me/${recipeId}`)
    } catch (error) {
      throw toApiError(error)
    }
  },
  addToMeal: async ({ mealId, recipeId }: MealRecipeInput) => {
    try {
      await protectedApi.post<void>(`/meals/me/${mealId}/recipes`, {
        recipeId,
      })
    } catch (error) {
      throw toApiError(error)
    }
  },
  removeFromMeal: async ({ mealId, recipeId }: MealRecipeInput) => {
    try {
      await protectedApi.delete<void>(`/meals/me/${mealId}/recipes/${recipeId}`)
    } catch (error) {
      throw toApiError(error)
    }
  },
}
