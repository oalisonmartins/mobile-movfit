import type { DietPortionsInput } from "@/domain/types/diet-portion-plan"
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
    meals: dietInput.meals,
  }
}
