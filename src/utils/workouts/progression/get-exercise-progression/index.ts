import {
  BODYWEIGHT_EXTRA_LOAD_STEP,
  DEFAULT_PROGRESSION_RULE,
} from "@/constants/progression"
import type { ExerciseProgression } from "@/domain/types/progression"
import { formatLoad } from "@/utils/units/format-load"
import { toKilograms } from "@/utils/units/to-kilograms"
import { getProgressionSets } from "../get-progression-sets"
import { toProgressionRule } from "../to-progression-rule"
import { buildStart } from "./build-start"
import { getBodyweightProgression } from "./get-bodyweight-progression"
import { getLoadedProgression } from "./get-loaded-progression"
import { measurePerformance } from "./measure-performance"
import { GetExerciseProgressionInput, ProgressionContext } from "./types"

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
    formatKg: weightInKg => formatLoad(weightInKg, unitSystem),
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
