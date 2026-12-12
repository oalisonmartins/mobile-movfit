import type { UnitSystem } from "@/domain/enums/profile"
import type { PaginatedResponse } from "@/domain/types/pagination"
import type { Recipe, RecipeInput, RecipesResult } from "@/domain/types/recipe"

export interface RecipePageResponse extends RecipesResult, PaginatedResponse {}

export interface RecipeResponse {
  unitSystem: UnitSystem
  recipe: Recipe
}

export interface UpdateRecipeInput {
  recipeId: string
  recipe: Partial<RecipeInput>
}

export interface MealRecipeInput {
  mealId: string
  recipeId: string
}
