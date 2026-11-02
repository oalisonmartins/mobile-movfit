import type { WorkoutSessionSet } from "@/types/workout-session"
import { formatDecimal } from "@/utils/numbers/format-decimal"

interface FormatWorkingSetsSummaryInput {
  sets: WorkoutSessionSet[]
  isBodyweight: boolean
}

interface LoadGroup {
  weightInKg: number
  reps: number[]
}

const formatLoad = (weightInKg: number, isBodyweight: boolean) => {
  const weight = `${formatDecimal(weightInKg, Number.isInteger(weightInKg) ? 0 : 1)} kg`

  return isBodyweight ? `+${weight}` : weight
}

export const formatWorkingSetsSummary = ({ sets, isBodyweight }: FormatWorkingSetsSummaryInput) => {
  const groups: LoadGroup[] = []

  for (const workoutSet of sets) {
    const weightInKg = workoutSet.weightInKg ?? 0
    const lastGroup = groups.at(-1)

    if (lastGroup && lastGroup.weightInKg === weightInKg) {
      lastGroup.reps.push(workoutSet.reps ?? 0)
      continue
    }

    groups.push({ weightInKg, reps: [workoutSet.reps ?? 0] })
  }

  return groups
    .map(group =>
      group.weightInKg > 0
        ? `${formatLoad(group.weightInKg, isBodyweight)} × ${group.reps.join(", ")}`
        : `${group.reps.join(", ")} reps`,
    )
    .join(" · ")
}
