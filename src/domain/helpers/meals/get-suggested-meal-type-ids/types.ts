import { MealTypeOption } from "@/shared/types/meal-type"

export type GetSuggestedMealTypeIdsInput = {
  mealsPerDay: number
  options: MealTypeOption[]
}
