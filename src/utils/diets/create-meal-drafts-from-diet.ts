import type { UnitSystem } from "@/enums/profile"
import type { DietMeal } from "@/types/diet"
import type { MealDraft } from "@/types/diet-draft"
import type { MealTypeOption } from "@/types/meal-type"
import { formatClockFromSeconds } from "@/utils/dates/format-clock-from-seconds"
import { toGrams } from "@/utils/units/to-grams"

const GRAMS_REFERENCE = 100

interface CreateMealDraftsFromDietParams {
  meals: DietMeal[]
  mealTypeOptions: MealTypeOption[]
  unitSystem: UnitSystem
}

const normalizeName = (name: string) => name.trim().toLocaleLowerCase()

export const createMealDraftsFromDiet = ({
  meals,
  mealTypeOptions,
  unitSystem,
}: CreateMealDraftsFromDietParams): MealDraft[] => {
  return meals
    .slice()
    .sort(
      (first, second) =>
        first.scheduledTimeInSeconds - second.scheduledTimeInSeconds,
    )
    .map(meal => ({
      key: meal.id,
      typeId: mealTypeOptions.find(
        option => normalizeName(option.name) === normalizeName(meal.name),
      )?.id,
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

        return {
          foodId: food.foodId,
          name: food.name,
          grams,
          isAmountAutomatic: false,
          caloriesPer100g:
            grams > 0 ? (food.calories * GRAMS_REFERENCE) / grams : 0,
        }
      }),
    }))
}
