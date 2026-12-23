import { DraftMeal } from "@/shared/types/draft-diet"
import { calculateDraftFoodCalories } from "./calculate-draft-food-calories"
import { calculateDraftRecipeCalories } from "./calculate-draft-recipe-calories"

export function calculateDraftMealCalories(meal: DraftMeal) {
  return (
    meal.foods.reduce((total, food) => {
      return total + calculateDraftFoodCalories(food)
    }, 0) +
    meal.recipes.reduce((total, recipe) => {
      return total + calculateDraftRecipeCalories(recipe)
    }, 0)
  )
}
