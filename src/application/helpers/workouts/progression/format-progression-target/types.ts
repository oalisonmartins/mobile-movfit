import { UnitSystem } from "@/shared/enums/profile"
import { ProgressionTarget } from "@/shared/types/progression"

export type FormatProgressionTargetInput = {
  target: ProgressionTarget
  isBodyweight: boolean
  unitSystem: UnitSystem
}
