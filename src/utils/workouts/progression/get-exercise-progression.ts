import {
  BODYWEIGHT_EXTRA_LOAD_STEP,
  DEFAULT_PROGRESSION_RULE,
  DELOAD_RATIO,
} from "@/constants/progression"
import type { UnitSystem } from "@/enums/profile"
import type {
  BodyweightVariation,
  ExerciseProgression,
  ProgressionRule,
} from "@/types/progression"
import type {
  WorkoutSessionExercise,
  WorkoutSessionSet,
} from "@/types/workout-session"
import { roundToStep } from "@/utils/numbers/round-to-step"
import { formatLoad } from "@/utils/units/format-load"
import { toKilograms } from "@/utils/units/to-kilograms"
import { getProgressionSets } from "./get-progression-sets"
import { toProgressionRule } from "./to-progression-rule"

interface GetExerciseProgressionInput {
  exercise: WorkoutSessionExercise
  history: WorkoutSessionExercise[]
  workingTypeIds: string[]
  variation: BodyweightVariation | undefined
  unitSystem: UnitSystem
}

interface Performance {
  topWeightInKg: number
  lowestReps: number
  hasHitTop: boolean
  hasMissedBottom: boolean
}

interface ProgressionContext {
  rule: ProgressionRule
  last: Performance
  isStalled: boolean
  variation: BodyweightVariation | undefined
  formatKg: (weightInKg: number) => string
  bodyweightExtraLoadStepInKg: number
}

const getTopWeight = (sets: WorkoutSessionSet[]) =>
  Math.max(...sets.map(workoutSet => workoutSet.weightInKg ?? 0))

const measurePerformance = (
  sets: WorkoutSessionSet[],
  rule: ProgressionRule,
): Performance => {
  const topWeightInKg = getTopWeight(sets)
  const reps = sets
    .filter(workoutSet => (workoutSet.weightInKg ?? 0) === topWeightInKg)
    .map(workoutSet => workoutSet.reps ?? 0)
  const lowestReps = Math.min(...reps)

  return {
    topWeightInKg,
    lowestReps,
    hasHitTop: reps.every(repetitions => repetitions >= rule.maxReps),
    hasMissedBottom: lowestReps < rule.minReps,
  }
}

const buildStart = (
  rule: ProgressionRule,
  isBodyweight: boolean,
): ExerciseProgression => ({
  action: "start",
  title: isBodyweight ? "Teste suas repetições" : "Encontre sua carga",
  description: isBodyweight
    ? `Faça de ${rule.minReps} a ${rule.maxReps} repetições com boa técnica, deixando ${rule.targetRepsInReserve} de sobra.`
    : `Escolha uma carga que permita de ${rule.minReps} a ${rule.maxReps} repetições, deixando ${rule.targetRepsInReserve} de sobra.`,
  target: { weightInKg: null, reps: rule.minReps },
  variationName: null,
})

const buildAddReps = (
  { rule, last, formatKg }: ProgressionContext,
  isBodyweight: boolean,
): ExerciseProgression => {
  const reps = Math.min(last.lowestReps + 1, rule.maxReps)
  const load = isBodyweight
    ? last.topWeightInKg > 0
      ? `peso corporal + ${formatKg(last.topWeightInKg)}`
      : "peso corporal"
    : formatKg(last.topWeightInKg)

  return {
    action: "add_reps",
    title: "Mais 1 repetição por série",
    description: `Mantenha ${load} e busque ${reps} repetições em cada série. Ao chegar a ${rule.maxReps} em todas, ${isBodyweight ? "você avança de nível" : "a carga sobe"}.`,
    target: {
      weightInKg: last.topWeightInKg > 0 ? last.topWeightInKg : null,
      reps,
    },
    variationName: null,
  }
}

const buildHold = ({
  rule,
  last,
}: ProgressionContext): ExerciseProgression => ({
  action: "hold",
  title: `Mantenha e chegue a ${rule.minReps} reps`,
  description: `Na última vez a série mais fraca teve ${last.lowestReps} repetições. Repita a mesma carga até fazer ao menos ${rule.minReps} em todas as séries.`,
  target: {
    weightInKg: last.topWeightInKg > 0 ? last.topWeightInKg : null,
    reps: rule.minReps,
  },
  variationName: null,
})

const getLoadedProgression = (
  context: ProgressionContext,
): ExerciseProgression => {
  const { rule, last, isStalled, formatKg } = context

  if (last.hasHitTop) {
    const weightInKg = last.topWeightInKg + rule.weightIncrementInKg

    return {
      action: "add_load",
      title: `Suba para ${formatKg(weightInKg)}`,
      description: `Você fez ${rule.maxReps} repetições em todas as séries com ${formatKg(last.topWeightInKg)}. Some ${formatKg(rule.weightIncrementInKg)} e volte para ${rule.minReps} repetições.`,
      target: { weightInKg, reps: rule.minReps },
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
      target: { weightInKg, reps: rule.minReps },
      variationName: null,
    }
  }

  if (last.hasMissedBottom) return buildHold(context)

  return buildAddReps(context, false)
}

const getBodyweightProgression = (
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
      target: { weightInKg: null, reps: rule.minReps },
      variationName: variation.harder,
    }
  }

  if (last.hasHitTop) {
    const weightInKg = last.topWeightInKg + bodyweightExtraLoadStepInKg

    return {
      action: "add_extra_load",
      title: `Adicione ${formatKg(bodyweightExtraLoadStepInKg)} de carga extra`,
      description: `Você fez ${rule.maxReps} repetições em todas as séries. Use colete, cinto de carga ou anilha (total de +${formatKg(weightInKg)}) e volte para ${rule.minReps} repetições.`,
      target: { weightInKg, reps: rule.minReps },
      variationName: null,
    }
  }

  if (isStalled && last.topWeightInKg > 0) {
    const weightInKg = Math.max(
      0,
      last.topWeightInKg - bodyweightExtraLoadStepInKg,
    )

    return {
      action: "deload",
      title:
        weightInKg > 0
          ? `Reduza a carga extra para ${formatKg(weightInKg)}`
          : "Volte ao peso corporal",
      description: `Duas sessões seguidas abaixo de ${rule.minReps} repetições. Tire um pouco da carga extra e reconstrua as repetições.`,
      target: {
        weightInKg: weightInKg > 0 ? weightInKg : null,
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
      target: { weightInKg: null, reps: rule.minReps },
      variationName: variation.easier,
    }
  }

  if (last.hasMissedBottom) return buildHold(context)

  return buildAddReps(context, true)
}

export const getExerciseProgression = ({
  exercise,
  history,
  workingTypeIds,
  variation,
  unitSystem,
}: GetExerciseProgressionInput): ExerciseProgression => {
  const rule = toProgressionRule(
    exercise.progression ?? DEFAULT_PROGRESSION_RULE,
  )
  const [lastSets = [], beforeLastSets = []] = history.map(item =>
    getProgressionSets(item, workingTypeIds),
  )

  if (lastSets.length === 0) return buildStart(rule, exercise.isBodyweight)

  const last = measurePerformance(lastSets, rule)
  const beforeLast =
    beforeLastSets.length > 0 ? measurePerformance(beforeLastSets, rule) : null
  const isStalled =
    last.hasMissedBottom &&
    beforeLast?.hasMissedBottom === true &&
    beforeLast.topWeightInKg === last.topWeightInKg
  const context: ProgressionContext = {
    rule,
    last,
    isStalled,
    variation,
    formatKg: weightInKg => formatLoad(weightInKg, unitSystem),
    bodyweightExtraLoadStepInKg: toKilograms(
      BODYWEIGHT_EXTRA_LOAD_STEP[unitSystem],
      unitSystem,
    ),
  }

  return exercise.isBodyweight
    ? getBodyweightProgression(context)
    : getLoadedProgression(context)
}
