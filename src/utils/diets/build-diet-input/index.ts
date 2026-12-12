import type { DietInput } from "@/domain/types/diet-input"
import { parseClockToSeconds } from "@/utils/dates/parse-clock-to-seconds"
import { fromGrams } from "@/utils/units/from-grams"
import { buildRecipeInput } from "./build-recipe-input"
import { BuildDietInput } from "./types"

export const buildDietInput = ({
  name,
  meals,
  unitSystem,
}: BuildDietInput): DietInput => {
  const dietName = name.trim()

  return {
    name: dietName ? dietName : undefined,
    meals: meals.map(meal => {
      const hasRecipes = meal.recipes.length > 0

      return {
        name: meal.name.trim(),
        scheduledTimeInSeconds: parseClockToSeconds(meal.time),
        foods: meal.foods.map(food => {
          if (food.isAmountAutomatic) {
            return {
              foodId: food.foodId,
            }
          }

          return {
            foodId: food.foodId,
            amount: fromGrams(food.grams, unitSystem),
          }
        }),
        recipes: hasRecipes
          ? meal.recipes.map(recipe => buildRecipeInput(recipe, unitSystem))
          : undefined,
      }
    }),
  }
}
