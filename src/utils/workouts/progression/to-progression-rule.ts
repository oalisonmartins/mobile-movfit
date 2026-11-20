import { DEFAULT_PROGRESSION_RULE } from "@/constants/progression"
import type { ProgressionRule } from "@/types/progression"

interface ProgressionRuleSource {
  minReps: number | null
  maxReps: number | null
  targetRepsInReserve: number | null
  weightIncrementInKg: number | null
}

const pickPositive = (value: number | null, fallback: number) =>
  value !== null && value > 0 ? value : fallback

export const toProgressionRule = (
  source: ProgressionRuleSource,
): ProgressionRule => {
  const minReps = pickPositive(source.minReps, DEFAULT_PROGRESSION_RULE.minReps)

  return {
    minReps,
    maxReps: Math.max(
      minReps,
      pickPositive(source.maxReps, DEFAULT_PROGRESSION_RULE.maxReps),
    ),
    targetRepsInReserve:
      source.targetRepsInReserve ??
      DEFAULT_PROGRESSION_RULE.targetRepsInReserve,
    weightIncrementInKg: pickPositive(
      source.weightIncrementInKg,
      DEFAULT_PROGRESSION_RULE.weightIncrementInKg,
    ),
  }
}
