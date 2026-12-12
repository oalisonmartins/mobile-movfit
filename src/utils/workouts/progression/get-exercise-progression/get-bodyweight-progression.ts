import { ExerciseProgression } from "@/domain/types/progression"
import { buildAddReps } from "./build-add-reps"
import { buildHold } from "./build-hold"
import { getTargetWeight } from "./get-target-weight"
import { ProgressionContext } from "./types"

export const getBodyweightProgression = (
  context: ProgressionContext,
): ExerciseProgression => {
  const {
    rule,
    last,
    isStalled,
    variation,
    formatKg,
    bodyweightExtraLoadStepInKg,
  } = context

  if (last.hasHitTop && variation?.harder) {
    return {
      action: "harder_variation",
      title: `Avance para ${variation.harder}`,
      description: `Você fez ${rule.maxReps} repetições em todas as séries. Troque pela variação mais difícil ou, se preferir manter o exercício, adicione ${formatKg(bodyweightExtraLoadStepInKg)} com colete ou anilha.`,
      target: {
        weightInKg: null,
        reps: rule.minReps,
      },
      variationName: variation.harder,
    }
  }

  if (last.hasHitTop) {
    const weightInKg = last.topWeightInKg + bodyweightExtraLoadStepInKg

    return {
      action: "add_extra_load",
      title: `Adicione ${formatKg(bodyweightExtraLoadStepInKg)} de carga extra`,
      description: `Você fez ${rule.maxReps} repetições em todas as séries. Use colete, cinto de carga ou anilha (total de +${formatKg(weightInKg)}) e volte para ${rule.minReps} repetições.`,
      target: {
        weightInKg,
        reps: rule.minReps,
      },
      variationName: null,
    }
  }

  if (isStalled && last.topWeightInKg > 0) {
    const weightInKg = Math.max(
      0,
      last.topWeightInKg - bodyweightExtraLoadStepInKg,
    )

    // biome-ignore format: ternário legível
    const title = weightInKg > 0
      ? `Reduza a carga extra para ${formatKg(weightInKg)}`
      : "Volte ao peso corporal"

    return {
      action: "deload",
      title,
      description: `Duas sessões seguidas abaixo de ${rule.minReps} repetições. Tire um pouco da carga extra e reconstrua as repetições.`,
      target: {
        weightInKg: getTargetWeight(weightInKg),
        reps: rule.minReps,
      },
      variationName: null,
    }
  }

  if (last.hasMissedBottom && last.topWeightInKg === 0 && variation?.easier) {
    return {
      action: "easier_variation",
      title: `Use ${variation.easier}`,
      description: `Ainda abaixo de ${rule.minReps} repetições. A variação mais fácil ajuda a acumular volume com boa técnica até voltar ao exercício original.`,
      target: {
        weightInKg: null,
        reps: rule.minReps,
      },
      variationName: variation.easier,
    }
  }

  if (last.hasMissedBottom) {
    return buildHold(context)
  }

  return buildAddReps(context, true)
}
