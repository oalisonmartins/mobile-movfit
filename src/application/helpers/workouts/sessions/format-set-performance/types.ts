import { UnitSystem } from "@/shared/enums/profile"

export type FormatSetPerformanceInput = {
  weightInKg: number | null
  reps: number | null
  isBodyweight: boolean
  unitSystem: UnitSystem
}
