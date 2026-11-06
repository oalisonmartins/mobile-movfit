import type { MealDraft, MealRecipeDraft } from "@/types/diet-draft"
import type { DietInput, DietMealRecipeInput } from "@/types/diet-input"
import { parseClockToSeconds } from "@/utils/dates/parse-clock-to-seconds"

interface BuildDietInputParams {
  name: string
  meals: MealDraft[]
}

const buildRecipeInput = (recipe: MealRecipeDraft): DietMealRecipeInput => {
  if (recipe.recipeId) {
    return { recipeId: recipe.recipeId }
  }

  return {
    name: recipe.name.trim(),
    ...(recipe.description?.trim() ? { description: recipe.description.trim() } : {}),
    ingredientFoods: recipe.ingredients.map(ingredient => ({
      foodId: ingredient.foodId,
      amountInGrams: ingredient.grams,
    })),
  }
}

export const buildDietInput = ({ name, meals }: BuildDietInputParams): DietInput => {
  return {
    ...(name.trim() ? { name: name.trim() } : {}),
    meals: meals.map(meal => ({
      name: meal.name.trim(),
      scheduledTimeInSeconds: parseClockToSeconds(meal.time),
      foods: meal.foods.map(food => ({ foodId: food.foodId, amountInGrams: food.grams })),
      ...(meal.recipes.length ? { recipes: meal.recipes.map(buildRecipeInput) } : {}),
    })),
  }
}
