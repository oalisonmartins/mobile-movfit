import { UnitSystem } from "@/enums/profile"
import { WorkoutSessionSet } from "@/types/workout-session"

export type FormatWorkingSetsSummaryInput = {
  sets: WorkoutSessionSet[]
  isBodyweight: boolean
  unitSystem: UnitSystem
}

export type LoadGroup = {
  weightInKg: number
  reps: number[]
}
