import { DietMeal } from "@/domain/types/diet"
import { NutritionEntry } from "@/domain/types/nutrition-entry"

export type FindNextPlanMealInput = {
  meals: DietMeal[]
  entries: NutritionEntry[]
  nowInSeconds: number
}
