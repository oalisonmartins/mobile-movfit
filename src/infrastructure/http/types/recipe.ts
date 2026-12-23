import type { PaginatedResponse } from "@/infrastructure/http/types/pagination"
import type { Recipe, RecipesResult } from "@/shared/contracts/recipe"
import type { UnitSystem } from "@/shared/enums/profile"

export interface RecipePageResponse extends RecipesResult, PaginatedResponse {}

export interface RecipeResponse {
  unitSystem: UnitSystem
  recipe: Recipe
}
