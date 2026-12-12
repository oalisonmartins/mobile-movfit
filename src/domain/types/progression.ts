export type ProgressionAction =
  | "start"
  | "add_reps"
  | "add_load"
  | "hold"
  | "deload"
  | "add_extra_load"
  | "harder_variation"
  | "easier_variation"

export interface ProgressionRule {
  minReps: number
  maxReps: number
  targetRepsInReserve: number
  weightIncrementInKg: number
}

export interface ProgressionTarget {
  weightInKg: number | null
  reps: number
}

export interface ExerciseProgression {
  action: ProgressionAction
  title: string
  description: string
  target: ProgressionTarget
  variationName: string | null
}

export interface BodyweightVariation {
  harder: string | null
  easier: string | null
}
