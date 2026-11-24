import { MealTypeOption } from "@/types/meal-type"

export type GetSuggestedMealTypeIdsInput = {
  mealsPerDay: number
  options: MealTypeOption[]
}
