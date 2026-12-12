import { UnitSystem } from "@/domain/enums/profile"
import { WorkoutSessionSet } from "@/domain/types/workout-session"

export type FormatWorkingSetsSummaryInput = {
  sets: WorkoutSessionSet[]
  isBodyweight: boolean
  unitSystem: UnitSystem
}

export type LoadGroup = {
  weightInKg: number
  reps: number[]
}
