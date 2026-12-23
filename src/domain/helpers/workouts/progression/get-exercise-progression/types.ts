import { UnitSystem } from "@/shared/enums/profile"
import {
  BodyweightVariation,
  ProgressionRule,
} from "@/shared/types/progression"
import { WorkoutSessionExercise } from "@/shared/types/workout-session"

export type GetExerciseProgressionInput = {
  exercise: WorkoutSessionExercise
  history: WorkoutSessionExercise[]
  workingTypeIds: string[]
  variation: BodyweightVariation | undefined
  formatKg: (weightInKg: number) => string
  unitSystem: UnitSystem
}

export type Performance = {
  topWeightInKg: number
  lowestReps: number
  hasHitTop: boolean
  hasMissedBottom: boolean
}

export type ProgressionContext = {
  rule: ProgressionRule
  last: Performance
  isStalled: boolean
  variation: BodyweightVariation | undefined
  formatKg: (weightInKg: number) => string
  bodyweightExtraLoadStepInKg: number
}
