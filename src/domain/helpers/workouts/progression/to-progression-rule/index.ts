import { DEFAULT_PROGRESSION_RULE } from "@/domain/constants/progression"
import type { ProgressionRule } from "@/shared/types/progression"
import { pickPositive } from "./pick-positive"
import { ProgressionRuleSource } from "./types"

export function toProgressionRule(
  source: ProgressionRuleSource,
): ProgressionRule {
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
