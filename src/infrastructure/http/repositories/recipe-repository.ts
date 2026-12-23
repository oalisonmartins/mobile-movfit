import type { AxiosInstance } from "axios"
import { fetchAllPages } from "@/infrastructure/helpers/api/fetch-all-pages"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type {
  RecipePageResponse,
  RecipeResponse,
} from "@/infrastructure/http/types/recipe"
import type {
  MealRecipeInput,
  UpdateRecipeInput,
} from "@/shared/contracts/inputs/recipe"
import type {
  Recipe,
  RecipeInput,
  RecipesResult,
} from "@/shared/contracts/recipe"
import type { RecipeRepository } from "@/shared/contracts/repositories/recipe-repository"

export class HttpRecipeRepository implements RecipeRepository {
  constructor(private readonly api: AxiosInstance) {}

  async addRecipeToMeal({ mealId, recipeId }: MealRecipeInput): Promise<void> {
    try {
      await this.api.post<void>(`/meals/me/${mealId}/recipes`, {
        recipeId,
      })
    } catch (error) {
      throw toApiError(error)
    }
  }

  async archiveRecipe(recipeId: string): Promise<void> {
    try {
      await this.api.patch<void>(`/recipes/me/${recipeId}/archive`)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async createRecipe(input: RecipeInput): Promise<Recipe> {
    try {
      const { data } = await this.api.post<RecipeResponse>("/recipes", input)

      return data.recipe
    } catch (error) {
      throw toApiError(error)
    }
  }

  async deleteRecipe(recipeId: string): Promise<void> {
    try {
      await this.api.delete<void>(`/recipes/me/${recipeId}`)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getRecipe(recipeId: string): Promise<RecipeResponse> {
    try {
      const { data } = await this.api.get<RecipeResponse>(
        `/recipes/me/${recipeId}`,
      )

      return data
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getRecipes(isArchived = false): Promise<RecipesResult> {
    try {
      const pages = await fetchAllPages(async params => {
        const { data } = await this.api.get<RecipePageResponse>("/recipes/me", {
          params: isArchived ? { ...params, isArchived } : params,
        })

        return data
      })

      return {
        unitSystem: pages[0].unitSystem,
        recipes: pages.flatMap(page => {
          return page.recipes
        }),
      }
    } catch (error) {
      throw toApiError(error)
    }
  }

  async removeRecipeFromMeal({
    mealId,
    recipeId,
  }: MealRecipeInput): Promise<void> {
    try {
      await this.api.delete<void>(`/meals/me/${mealId}/recipes/${recipeId}`)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async unarchiveRecipe(recipeId: string): Promise<void> {
    try {
      await this.api.patch<void>(`/recipes/me/${recipeId}/unarchive`)
    } catch (error) {
      throw toApiError(error)
    }
  }

  async updateRecipe({ recipeId, recipe }: UpdateRecipeInput): Promise<Recipe> {
    try {
      const { data } = await this.api.patch<RecipeResponse>(
        `/recipes/me/${recipeId}`,
        recipe,
      )

      return data.recipe
    } catch (error) {
      throw toApiError(error)
    }
  }
}
