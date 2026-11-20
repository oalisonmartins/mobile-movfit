import type { DietMealFood } from "@/types/diet"
import type { NutritionEntry } from "@/types/nutrition-entry"

export const getPendingPlannedFoods = (
  plannedFoods: DietMealFood[],
  entries: NutritionEntry[],
) => {
  const loggedFoodIds = new Set(entries.map(entry => entry.food.id))

  return plannedFoods.filter(
    plannedFood => !loggedFoodIds.has(plannedFood.foodId),
  )
}
