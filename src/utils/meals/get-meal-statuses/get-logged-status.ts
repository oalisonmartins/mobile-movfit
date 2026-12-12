import { MEAL_ON_TARGET_RATIO, MealStatus } from "@/constants/meal-status"
import { DietMeal } from "@/domain/types/diet"
import { NutritionEntry } from "@/domain/types/nutrition-entry"

export const getLoggedStatus = (
  meal: DietMeal,
  entries: NutritionEntry[],
): MealStatus | null => {
  const mealEntries = entries.filter(entry => entry.mealId === meal.id)

  if (mealEntries.length === 0) {
    return null
  }

  const plannedCalories = meal.foods.reduce((total, food) => {
    return total + food.calories
  }, 0)
  const loggedCalories = mealEntries.reduce((total, entry) => {
    return total + entry.macros.calories
  }, 0)

  const isOnTarget =
    plannedCalories === 0 ||
    loggedCalories >= plannedCalories * MEAL_ON_TARGET_RATIO

  if (isOnTarget) {
    return "done"
  }

  return "partial"
}
