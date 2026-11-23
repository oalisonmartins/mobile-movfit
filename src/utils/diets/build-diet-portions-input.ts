import type { UnitSystem } from "@/enums/profile"
import type { MealDraft } from "@/types/diet-draft"
import type { DietPortionsInput } from "@/types/diet-portion-plan"
import { buildDietInput } from "./build-diet-input"

interface BuildDietPortionsInputParams {
  meals: MealDraft[]
  unitSystem: UnitSystem
}

export const buildDietPortionsInput = ({
  meals,
  unitSystem,
}: BuildDietPortionsInputParams): DietPortionsInput => ({
  meals: buildDietInput({ name: "", meals, unitSystem }).meals,
})
