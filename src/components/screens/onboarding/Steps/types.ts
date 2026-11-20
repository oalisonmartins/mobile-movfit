import type { UnitSystem } from "@/enums/profile"
import { EmphasizedMuscle } from "@/enums/workout"
import { BodyMeasurementsDraft } from "@/schemas/onboarding"
import { Errors } from "../draft"

export type Props = {
  value: BodyMeasurementsDraft
  onChange: (value: BodyMeasurementsDraft) => void
  errors: Errors
  emphasizedMuscles: EmphasizedMuscle[]
  unitSystem: UnitSystem
}
