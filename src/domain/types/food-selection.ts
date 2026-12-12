import type { Food } from "@/domain/types/diet"

export interface FoodSelection {
  food: Food
  grams: number
  mealId?: string
  isAmountAutomatic: boolean
}
