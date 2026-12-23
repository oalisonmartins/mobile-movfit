import type { UnitSystem } from "@/shared/enums/profile"
import type { Recipe } from "@/shared/types/recipe"

export interface RecipeDetail {
  unitSystem: UnitSystem
  recipe: Recipe
}
