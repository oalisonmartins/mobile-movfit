import { GRAMS_REFERENCE } from "@/constants/diets/draft-diet"
import type { DraftMeal } from "@/domain/types/draft-diet"
import { formatClockFromSeconds } from "@/utils/dates/format-clock-from-seconds"
import { toGrams } from "@/utils/units/to-grams"
import { normalizeName } from "./normalize-name"
import { CreateMealDraftsFromDietInput } from "./types"

export const createMealDraftsFromDiet = ({
  meals,
  mealTypeOptions,
  unitSystem,
}: CreateMealDraftsFromDietInput): DraftMeal[] => {
  return meals
    .slice()
    .sort((a, b) => a.scheduledTimeInSeconds - b.scheduledTimeInSeconds)
    .map(meal => {
      const mealType = mealTypeOptions.find(
        option => normalizeName(option.name) === normalizeName(meal.name),
      )

      return {
        key: meal.id,
        typeId: mealType?.id,
        name: meal.name,
        time: formatClockFromSeconds(meal.scheduledTimeInSeconds),
        recipes: meal.recipes.map(recipe => ({
          key: recipe.recipeId,
          recipeId: recipe.recipeId,
          name: recipe.name,
          ingredients: [],
        })),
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
