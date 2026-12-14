import {
  EMPHASIZED_MUSCLE_EXTRA_SETS,
  WEEKLY_SETS_TARGET_BY_EXPERIENCE,
} from "@/constants/workout-generator"
import { WEEKLY_SETS_RANGE } from "@/constants/workout-volume"
import type { EmphasizedMuscle } from "@/domain/enums/workout"
import { clamp } from "@/utils/numbers/clamp"
import type { GeneratorPreference } from "./types"

export function getWeeklySetsTarget(
  muscle: EmphasizedMuscle,
  {
    experienceLevel,
    emphasizedMuscles,
  }: Pick<GeneratorPreference, "experienceLevel" | "emphasizedMuscles">,
) {
  const extraSets = emphasizedMuscles.includes(muscle)
    ? EMPHASIZED_MUSCLE_EXTRA_SETS
    : 0

  return clamp(
    WEEKLY_SETS_TARGET_BY_EXPERIENCE[experienceLevel] + extraSets,
    WEEKLY_SETS_RANGE.min,
    WEEKLY_SETS_RANGE.max,
  )
}
