import { getDefaultMeals } from "@/domain/helpers/meals/get-default-meals"
import { GetSuggestedMealTypeIdsInput } from "./types"

export function getSuggestedMealTypeIds({
  mealsPerDay,
  options,
}: GetSuggestedMealTypeIdsInput) {
  const suggestedNames = getDefaultMeals(mealsPerDay).map(meal => {
    return meal.name
  })

  return options
    .filter(option => {
      return suggestedNames.includes(option.name)
    })
    .map(option => {
      return option.id
    })
}
