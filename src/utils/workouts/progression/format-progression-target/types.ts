import { UnitSystem } from "@/domain/enums/profile"
import { ProgressionTarget } from "@/domain/types/progression"

export type FormatProgressionTargetInput = {
  target: ProgressionTarget
  isBodyweight: boolean
  unitSystem: UnitSystem
}
