import { MUSCLE_LABELS } from "@/constants/labels"
import { WEEKLY_SETS_RANGE } from "@/constants/training-volume"
import type { MuscleGoalProgress } from "@/types/training-volume"
import { capitalize } from "../capitalize"
import { joinWithAnd } from "../join-with-and"

const GAPS_LIMIT = 3

export const describeWeeklyGoalGaps = (muscles: MuscleGoalProgress[]) => {
  const gaps = muscles
    .filter(
      row =>
        row.plannedSets > 0 &&
        Math.max(row.plannedSets, row.doneSets) < WEEKLY_SETS_RANGE.min,
    )
    .map(row => ({
      name: MUSCLE_LABELS[row.muscle].toLowerCase(),
      missingSets:
        WEEKLY_SETS_RANGE.min - Math.max(row.plannedSets, row.doneSets),
    }))
    .sort((first, second) => first.missingSets - second.missingSets)
    .slice(0, GAPS_LIMIT)

  if (gaps.length === 0) return null

  const isSingle = gaps.length === 1
  const missing = gaps.map(
    (gap, gapIndex) =>
      `${gap.missingSets}${gapIndex === 0 ? (gap.missingSets === 1 ? " série" : " séries") : ""} de ${gap.name}`,
  )

  return {
    title: `${capitalize(joinWithAnd(gaps.map(gap => gap.name)))} ${isSingle ? "fica" : "ficam"} abaixo da meta`,
    description: `${isSingle && gaps[0].missingSets === 1 ? "Falta" : "Faltam"} ${joinWithAnd(missing)} para chegar a ${WEEKLY_SETS_RANGE.min}.`,
  }
}
