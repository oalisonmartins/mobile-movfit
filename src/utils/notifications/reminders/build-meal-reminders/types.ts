import { DietMeal } from "@/domain/types/diet"

export type BuildMealRemindersInput = {
  meals: Pick<DietMeal, "id" | "name" | "scheduledTimeInSeconds">[]
  loggedMealIdsToday: string[]
  isCalorieTargetMetToday: boolean
  from: Date
}
