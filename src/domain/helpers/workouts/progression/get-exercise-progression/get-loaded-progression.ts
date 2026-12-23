import { DELOAD_RATIO } from "@/domain/constants/progression"
import { roundToStep } from "@/shared/helpers/numbers/round-to-step"
import { ExerciseProgression } from "@/shared/types/progression"
import { buildAddReps } from "./build-add-reps"
import { buildHold } from "./build-hold"
import { ProgressionContext } from "./types"

export function getLoadedProgression(
  context: ProgressionContext,
): ExerciseProgression {
  const { rule, last, isStalled, formatKg } = context

  if (last.hasHitTop) {
    const weightInKg = last.topWeightInKg + rule.weightIncrementInKg

    return {
      action: "add_load",
      title: `Suba para ${formatKg(weightInKg)}`,
      description: `Você fez ${rule.maxReps} repetições em todas as séries com ${formatKg(last.topWeightInKg)}. Some ${formatKg(rule.weightIncrementInKg)} e volte para ${rule.minReps} repetições.`,
      target: {
        weightInKg,
        reps: rule.minReps,
      },
      variationName: null,
    }
  }

  if (isStalled && last.topWeightInKg > 0) {
    const weightInKg = roundToStep(
      last.topWeightInKg * DELOAD_RATIO,
      rule.weightIncrementInKg,
    )

    return {
      action: "deload",
      title: `Reduza para ${formatKg(weightInKg)}`,
      description: `Duas sessões seguidas abaixo de ${rule.minReps} repetições. Reduza cerca de 10% da carga e reconstrua a progressão com boa técnica.`,
      target: {
        weightInKg,
        reps: rule.minReps,
      },
      variationName: null,
    }
  }

  if (last.hasMissedBottom) {
    return buildHold(context)
  }

  return buildAddReps(context, false)
}
