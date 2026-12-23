import { fromGrams } from "@/domain/helpers/units/from-grams"
import { parseClockToSeconds } from "@/shared/helpers/dates/parse-clock-to-seconds"
import type { DietInput } from "@/shared/types/diet-input"
import { buildRecipeInput } from "./build-recipe-input"
import { BuildDietInput } from "./types"

export function buildDietInput({
  name,
  meals,
  unitSystem,
}: BuildDietInput): DietInput {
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
          ? meal.recipes.map(recipe => {
              return buildRecipeInput(recipe, unitSystem)
            })
          : undefined,
      }
    }),
  }
}
