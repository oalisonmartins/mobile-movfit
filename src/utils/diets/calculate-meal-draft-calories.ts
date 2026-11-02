import type { MealDraft, MealFoodDraft } from "@/types/diet-draft"

export const calculateFoodDraftCalories = (food: MealFoodDraft) => (food.caloriesPer100g * food.grams) / 100

export const calculateMealDraftCalories = (meal: MealDraft) =>
  meal.foods.reduce((total, food) => total + calculateFoodDraftCalories(food), 0)
