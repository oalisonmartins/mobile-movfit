import { UnitSystem } from "@/enums/profile"
import { ProgressionTarget } from "@/types/progression"

export type FormatProgressionTargetInput = {
  target: ProgressionTarget
  isBodyweight: boolean
  unitSystem: UnitSystem
}
