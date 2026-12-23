import { buildDietInput } from "@/domain/helpers/diets/build-diet-input"
import type { DietPortionsInput } from "@/shared/types/diet-portion-plan"
import { BuildDietPortionsInput } from "./types"

export function buildDietPortionsInput({
  meals,
  unitSystem,
}: BuildDietPortionsInput): DietPortionsInput {
  const dietInput = buildDietInput({
    name: "",
    meals,
    unitSystem,
  })

  return {
    meals: dietInput.meals,
  }
}
