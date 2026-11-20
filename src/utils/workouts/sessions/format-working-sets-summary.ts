import type { UnitSystem } from "@/enums/profile"
import type { WorkoutSessionSet } from "@/types/workout-session"
import { formatLoad } from "@/utils/units/format-load"

interface FormatWorkingSetsSummaryInput {
  sets: WorkoutSessionSet[]
  isBodyweight: boolean
  unitSystem: UnitSystem
}

interface LoadGroup {
  weightInKg: number
  reps: number[]
}

export const formatWorkingSetsSummary = ({
  sets,
  isBodyweight,
  unitSystem,
}: FormatWorkingSetsSummaryInput) => {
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
        ? `${isBodyweight ? "+" : ""}${formatLoad(group.weightInKg, unitSystem)} × ${group.reps.join(", ")}`
        : `${group.reps.join(", ")} reps`,
    )
    .join(" · ")
}
