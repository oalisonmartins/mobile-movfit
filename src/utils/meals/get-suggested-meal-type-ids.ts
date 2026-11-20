import type { MealTypeOption } from "@/types/meal-type"
import { getDefaultMeals } from "./get-default-meals"

interface GetSuggestedMealTypeIdsInput {
  mealsPerDay: number
  options: MealTypeOption[]
}

export const getSuggestedMealTypeIds = ({
  mealsPerDay,
  options,
}: GetSuggestedMealTypeIdsInput) => {
  const suggestedNames = getDefaultMeals(mealsPerDay).map(meal => meal.name)

  return options
    .filter(option => suggestedNames.includes(option.name))
    .map(option => option.id)
}
