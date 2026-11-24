import type { Food } from "@/types/diet"

export interface FoodSelection {
  food: Food
  grams: number
  mealId?: string
  isAmountAutomatic: boolean
}
