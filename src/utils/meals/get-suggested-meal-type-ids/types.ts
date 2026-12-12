import { MealTypeOption } from "@/domain/types/meal-type"

export type GetSuggestedMealTypeIdsInput = {
  mealsPerDay: number
  options: MealTypeOption[]
}
