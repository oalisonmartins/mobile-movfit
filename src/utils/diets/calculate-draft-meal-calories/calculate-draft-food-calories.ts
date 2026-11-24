import { DraftMealFood } from "@/types/draft-diet"

export const calculateDraftFoodCalories = (food: DraftMealFood) => {
  return (food.caloriesPer100g * food.grams) / 100
}
