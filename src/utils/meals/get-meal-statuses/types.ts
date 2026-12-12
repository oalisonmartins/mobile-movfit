import { DietMeal } from "@/domain/types/diet"
import { NutritionEntry } from "@/domain/types/nutrition-entry"

export type GetMealStatusesInput = {
  meals: DietMeal[]
  entries: NutritionEntry[]
  isToday: boolean
  nowInSeconds: number
}
