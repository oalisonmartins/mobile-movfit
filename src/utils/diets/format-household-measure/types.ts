import { UnitSystem } from "@/enums/profile"
import { HouseholdMeasure } from "@/types/diet-portion-plan"

export type FormatHouseholdMeasureInput = {
  measure: HouseholdMeasure | null
  amount: number
  unitSystem: UnitSystem
}
