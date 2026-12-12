import type { UnitSystem } from "@/domain/enums/profile"
import type { ProgressionRule } from "@/domain/types/progression"

export const DEFAULT_PROGRESSION_RULE: ProgressionRule = {
  minReps: 8,
  maxReps: 12,
  targetRepsInReserve: 2,
  weightIncrementInKg: 2.5,
}

export const DELOAD_RATIO = 0.9

export const PROGRESSION_HISTORY_LIMIT = 2

export const BODYWEIGHT_EXTRA_LOAD_STEP: Record<UnitSystem, number> = {
  METRIC: 2.5,
  IMPERIAL: 5,
}

export const RECENT_PERFORMANCES_LIMIT = 3

export const EXCLUDED_SET_TYPE_IDS = ["DROP_SET"]
