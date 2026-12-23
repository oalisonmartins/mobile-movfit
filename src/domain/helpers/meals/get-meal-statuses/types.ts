import { DietMeal } from "@/shared/types/diet"
import { NutritionEntry } from "@/shared/types/nutrition-entry"

export type GetMealStatusesInput = {
  meals: DietMeal[]
  entries: NutritionEntry[]
  isToday: boolean
  nowInSeconds: number
}
