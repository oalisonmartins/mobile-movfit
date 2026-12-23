import { DraftMealFood } from "@/shared/types/draft-diet"

export function calculateDraftFoodCalories(food: DraftMealFood) {
  return (food.caloriesPer100g * food.grams) / 100
}
