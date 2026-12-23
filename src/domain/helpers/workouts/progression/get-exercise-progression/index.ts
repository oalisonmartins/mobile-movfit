import {
  BODYWEIGHT_EXTRA_LOAD_STEP,
  DEFAULT_PROGRESSION_RULE,
} from "@/domain/constants/progression"
import { getProgressionSets } from "@/domain/helpers/workouts/progression/get-progression-sets"
import { toProgressionRule } from "@/domain/helpers/workouts/progression/to-progression-rule"
import { toKilograms } from "@/shared/helpers/units/to-kilograms"
import type { ExerciseProgression } from "@/shared/types/progression"
import { buildStart } from "./build-start"
import { getBodyweightProgression } from "./get-bodyweight-progression"
import { getLoadedProgression } from "./get-loaded-progression"
import { measurePerformance } from "./measure-performance"
import { GetExerciseProgressionInput, ProgressionContext } from "./types"

export function getExerciseProgression({
  exercise,
  history,
  workingTypeIds,
  variation,
  formatKg,
  unitSystem,
}: GetExerciseProgressionInput): ExerciseProgression {
  const rule = toProgressionRule(
    exercise.progression ?? DEFAULT_PROGRESSION_RULE,
  )
  const [lastSets = [], beforeLastSets = []] = history.map(item => {
    return getProgressionSets(item, workingTypeIds)
  })

  if (lastSets.length === 0) {
    return buildStart(rule, exercise.isBodyweight)
  }

  const last = measurePerformance(lastSets, rule)

  // biome-ignore format: ternário legível
  const beforeLast = beforeLastSets.length > 0
    ? measurePerformance(beforeLastSets, rule)
    : null

  const isStalled =
    last.hasMissedBottom &&
    beforeLast?.hasMissedBottom === true &&
    beforeLast.topWeightInKg === last.topWeightInKg

  const context: ProgressionContext = {
    rule,
    last,
    isStalled,
    variation,
    formatKg,
    bodyweightExtraLoadStepInKg: toKilograms(
      BODYWEIGHT_EXTRA_LOAD_STEP[unitSystem],
      unitSystem,
    ),
  }

  if (exercise.isBodyweight) {
    return getBodyweightProgression(context)
  }

  return getLoadedProgression(context)
}
