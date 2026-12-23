import { UnitSystem } from "@/application/adapters/profile"
import { HouseholdMeasure } from "@/shared/contracts/diet"

export type FormatHouseholdMeasureInput = {
  measure: HouseholdMeasure | null
  amount: number
  unitSystem: UnitSystem
}
