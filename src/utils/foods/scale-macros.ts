import { MACROS_REFERENCE_IN_GRAMS } from "@/constants/foods/macros"
import { Food } from "@/domain/types/diet"

export const scaleMacros = (food: Food, grams: number) => {
  const factor = grams / MACROS_REFERENCE_IN_GRAMS

  return {
    calories: food.macros.caloriesPer100g * factor,
    proteins: food.macros.proteinsPer100g * factor,
    carbs: food.macros.carbsPer100g * factor,
    fats: food.macros.fatsPer100g * factor,
    fibers: food.macros.fibersPer100g * factor,
  }
}
