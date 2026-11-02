import type { MacroKey } from "@/constants/nutrients"
import type { DietMeal } from "@/types/diet"

export type PlannedNutrients = Record<"calories" | MacroKey, number>

export const sumPlannedNutrients = (meals: DietMeal[]): PlannedNutrients => {
  const foods = meals.flatMap(meal => meal.foods)

  return {
    calories: foods.reduce((total, food) => total + food.calories, 0),
    proteins: foods.reduce((total, food) => total + food.proteinsInGrams, 0),
    carbohydrates: foods.reduce((total, food) => total + food.carbohydratesInGrams, 0),
    fats: foods.reduce((total, food) => total + food.fatsInGrams, 0),
  }
}
