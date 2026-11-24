import { DietMeal } from "@/types/diet"
import { NutritionEntry } from "@/types/nutrition-entry"

export type GetMealStatusesInput = {
  meals: DietMeal[]
  entries: NutritionEntry[]
  isToday: boolean
  nowInSeconds: number
}
