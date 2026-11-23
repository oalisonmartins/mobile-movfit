import type { UnitSystem } from "@/enums/profile"
import type { MealDraft, MealRecipeDraft } from "@/types/diet-draft"
import type { DietInput, DietMealRecipeInput } from "@/types/diet-input"
import { parseClockToSeconds } from "@/utils/dates/parse-clock-to-seconds"
import { fromGrams } from "@/utils/units/from-grams"

interface BuildDietInputParams {
  name: string
  meals: MealDraft[]
  unitSystem: UnitSystem
}

const buildRecipeInput = (
  recipe: MealRecipeDraft,
  unitSystem: UnitSystem,
): DietMealRecipeInput => {
  if (recipe.recipeId) {
    return { recipeId: recipe.recipeId }
  }

  return {
    name: recipe.name.trim(),
    ...(recipe.description?.trim()
      ? { description: recipe.description.trim() }
      : {}),
    ingredientFoods: recipe.ingredients.map(ingredient => ({
      foodId: ingredient.foodId,
      amount: fromGrams(ingredient.grams, unitSystem),
    })),
  }
}

export const buildDietInput = ({
  name,
  meals,
  unitSystem,
}: BuildDietInputParams): DietInput => {
  return {
    ...(name.trim() ? { name: name.trim() } : {}),
    meals: meals.map(meal => ({
      name: meal.name.trim(),
      scheduledTimeInSeconds: parseClockToSeconds(meal.time),
      foods: meal.foods.map(food =>
        food.isAmountAutomatic
          ? { foodId: food.foodId }
          : { foodId: food.foodId, amount: fromGrams(food.grams, unitSystem) },
      ),
      ...(meal.recipes.length
        ? {
            recipes: meal.recipes.map(recipe =>
              buildRecipeInput(recipe, unitSystem),
            ),
          }
        : {}),
    })),
  }
}
