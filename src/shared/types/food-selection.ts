import type { Food } from "@/shared/types/diet"

export interface FoodSelection {
  food: Food
  grams: number
  mealId?: string
  isAmountAutomatic: boolean
}
