import { DietMeal } from "@/types/diet"
import { NutritionEntry } from "@/types/nutrition-entry"

export type FindNextPlanMealInput = {
  meals: DietMeal[]
  entries: NutritionEntry[]
  nowInSeconds: number
}
