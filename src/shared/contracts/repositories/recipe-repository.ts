import type {
  MealRecipeInput,
  UpdateRecipeInput,
} from "@/shared/contracts/inputs/recipe"
import type { RecipeDetail } from "@/shared/contracts/recipe-detail"
import type { Recipe, RecipeInput, RecipesResult } from "@/shared/types/recipe"

export interface RecipeRepository {
  addRecipeToMeal(input: MealRecipeInput): Promise<void>
  archiveRecipe(recipeId: string): Promise<void>
  createRecipe(input: RecipeInput): Promise<Recipe>
  deleteRecipe(recipeId: string): Promise<void>
  getRecipe(recipeId: string): Promise<RecipeDetail>
  getRecipes(isArchived?: boolean): Promise<RecipesResult>
  removeRecipeFromMeal(input: MealRecipeInput): Promise<void>
  unarchiveRecipe(recipeId: string): Promise<void>
  updateRecipe(input: UpdateRecipeInput): Promise<Recipe>
}
