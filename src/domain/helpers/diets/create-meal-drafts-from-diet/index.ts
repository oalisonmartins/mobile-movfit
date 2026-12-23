import { GRAMS_REFERENCE } from "@/domain/constants/diets/draft-diet"
import { toGrams } from "@/domain/helpers/units/to-grams"
import { formatClockFromSeconds } from "@/shared/helpers/dates/format-clock-from-seconds"
import type { DraftMeal } from "@/shared/types/draft-diet"
import { normalizeName } from "./normalize-name"
import { CreateMealDraftsFromDietInput } from "./types"

export function createMealDraftsFromDiet({
  meals,
  mealTypeOptions,
  unitSystem,
}: CreateMealDraftsFromDietInput): DraftMeal[] {
  return meals
    .slice()
    .sort((a, b) => {
      return a.scheduledTimeInSeconds - b.scheduledTimeInSeconds
    })
    .map(meal => {
      const mealType = mealTypeOptions.find(option => {
        return normalizeName(option.name) === normalizeName(meal.name)
      })

      return {
        key: meal.id,
        typeId: mealType?.id,
        name: meal.name,
        time: formatClockFromSeconds(meal.scheduledTimeInSeconds),
        recipes: meal.recipes.map(recipe => {
          return {
            key: recipe.recipeId,
            recipeId: recipe.recipeId,
            name: recipe.name,
            ingredients: [],
          }
        }),
        foods: meal.foods.map(food => {
          const grams = toGrams(food.amount, unitSystem)

          // biome-ignore format: ternário legível
          const caloriesPer100g = grams > 0
            ? (food.calories * GRAMS_REFERENCE) / grams
            : 0

          return {
            foodId: food.foodId,
            name: food.name,
            grams,
            isAmountAutomatic: false,
            caloriesPer100g,
          }
        }),
      }
    })
}
