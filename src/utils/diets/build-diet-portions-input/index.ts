import type { DietPortionsInput } from "@/types/diet-portion-plan"
import { fromGrams } from "@/utils/units/from-grams"
import { buildDietInput } from "../build-diet-input"
import { BuildDietPortionsInput } from "./types"

export const buildDietPortionsInput = ({
  meals,
  unitSystem,
}: BuildDietPortionsInput): DietPortionsInput => {
  const dietInput = buildDietInput({
    name: "",
    meals,
    unitSystem,
  })

  return {
    // Os alimentos ✦ levam a quantidade que a tela mostra, para a API não
    // mudá-la à toa quando a refeição muda.
    meals: dietInput.meals.map((meal, mealIndex) => ({
      ...meal,
      foods: meal.foods.map((food, foodIndex) => {
        const draftFood = meals[mealIndex]?.foods[foodIndex]
        const hasCurrentAmount =
          food.amount === undefined &&
          draftFood?.isAmountAutomatic &&
          draftFood.grams > 0

        return hasCurrentAmount
          ? { ...food, currentAmount: fromGrams(draftFood.grams, unitSystem) }
          : food
      }),
    })),
  }
}
