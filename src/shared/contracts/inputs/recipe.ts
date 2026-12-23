import type { RecipeInput } from "@/shared/types/recipe"

export interface UpdateRecipeInput {
  recipeId: string
  recipe: Partial<RecipeInput>
}

export interface MealRecipeInput {
  mealId: string
  recipeId: string
}
