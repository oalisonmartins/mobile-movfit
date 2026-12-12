import { UnitSystem } from "@/domain/enums/profile"
import { HouseholdMeasure } from "@/domain/types/diet-portion-plan"

export type FormatHouseholdMeasureInput = {
  measure: HouseholdMeasure | null
  amount: number
  unitSystem: UnitSystem
}
