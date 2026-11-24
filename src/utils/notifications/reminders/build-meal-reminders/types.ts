import { DietMeal } from "@/types/diet"

export type BuildMealRemindersInput = {
  meals: DietMeal[]
  loggedMealIdsToday: string[]
  from: Date
}
