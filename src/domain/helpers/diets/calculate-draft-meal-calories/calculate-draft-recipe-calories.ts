import { DraftMealRecipe } from "@/shared/types/draft-diet"
import { calculateDraftFoodCalories } from "./calculate-draft-food-calories"

export function calculateDraftRecipeCalories(recipe: DraftMealRecipe) {
  return recipe.ingredients.reduce((total, ingredient) => {
    return total + calculateDraftFoodCalories(ingredient)
  }, 0)
}
