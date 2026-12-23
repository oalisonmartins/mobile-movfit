import {
  MEAL_ON_TARGET_RATIO,
  MealStatus,
} from "@/domain/constants/meal-status"
import { DietMeal } from "@/shared/types/diet"
import { NutritionEntry } from "@/shared/types/nutrition-entry"

export function getLoggedStatus(
  meal: DietMeal,
  entries: NutritionEntry[],
): MealStatus | null {
  const mealEntries = entries.filter(entry => {
    return entry.mealId === meal.id
  })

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
