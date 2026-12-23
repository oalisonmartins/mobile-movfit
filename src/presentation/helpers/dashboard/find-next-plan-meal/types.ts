import { DietMeal } from "@/shared/contracts/diet"
import { NutritionEntry } from "@/shared/contracts/nutrition"

export type FindNextPlanMealInput = {
  meals: DietMeal[]
  entries: NutritionEntry[]
  nowInSeconds: number
}
