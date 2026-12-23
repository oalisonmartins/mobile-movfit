import { UnitSystem } from "@/shared/enums/profile"
import { WorkoutSessionSet } from "@/shared/types/workout-session"

export type FormatWorkingSetsSummaryInput = {
  sets: WorkoutSessionSet[]
  isBodyweight: boolean
  unitSystem: UnitSystem
}

export type LoadGroup = {
  weightInKg: number
  reps: number[]
}
