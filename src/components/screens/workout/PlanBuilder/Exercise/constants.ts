import type { UnitSystem } from "@/enums/profile"

export const REST_STEP_IN_SECONDS = 15
export const MIN_REST_IN_SECONDS = 0
export const MAX_REST_IN_SECONDS = 600
export const MIN_REPS = 1
export const MAX_REPS = 50
export const MIN_REPS_IN_RESERVE = 0
export const MAX_REPS_IN_RESERVE = 5
export const WEIGHT_INCREMENT_INPUT: Record<
  UnitSystem,
  { step: number; min: number; max: number }
> = {
  METRIC: { step: 0.5, min: 0.5, max: 10 },
  IMPERIAL: { step: 1, min: 1, max: 25 },
}
export const MAX_SETS = 20
export const CODE_WIDTH = 28
export const ACTION_SIZE = 32
