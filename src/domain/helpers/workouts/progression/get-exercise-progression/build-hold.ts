import { ExerciseProgression } from "@/shared/types/progression"
import { getTargetWeight } from "./get-target-weight"
import { ProgressionContext } from "./types"

export function buildHold({
  rule,
  last,
}: ProgressionContext): ExerciseProgression {
  return {
    action: "hold",
    title: `Mantenha e chegue a ${rule.minReps} reps`,
    description: `Na última vez a série mais fraca teve ${last.lowestReps} repetições. Repita a mesma carga até fazer ao menos ${rule.minReps} em todas as séries.`,
    target: {
      weightInKg: getTargetWeight(last.topWeightInKg),
      reps: rule.minReps,
    },
    variationName: null,
  }
}
