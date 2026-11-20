import { WEEKLY_SETS_RANGE } from "@/constants/training-volume"
import type { WeeklyGoalProgress } from "@/types/training-volume"

export const describeWeeklyGoalOutlook = ({
  muscles,
  doneSets,
  plannedSets,
}: WeeklyGoalProgress) => {
  const reachableCount = muscles.filter(
    row => Math.max(row.plannedSets, row.doneSets) >= WEEKLY_SETS_RANGE.min,
  ).length
  const outlook =
    reachableCount === 0
      ? "nenhum músculo chega à meta"
      : reachableCount === 1
        ? "1 músculo chega à meta"
        : `${reachableCount} músculos chegam à meta`

  return `${doneSets} de ${plannedSets} séries feitas. Concluindo o plano, ${outlook}.`
}
