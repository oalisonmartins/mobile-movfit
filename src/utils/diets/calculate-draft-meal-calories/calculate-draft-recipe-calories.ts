import { DraftMealRecipe } from "@/domain/types/draft-diet"
import { calculateDraftFoodCalories } from "./calculate-draft-food-calories"

export const calculateDraftRecipeCalories = (recipe: DraftMealRecipe) => {
  return recipe.ingredients.reduce(
    (total, ingredient) => total + calculateDraftFoodCalories(ingredient),
    0,
  )
}
