import { formatLoadGroup } from "./format-load-group"
import { FormatWorkingSetsSummaryInput, LoadGroup } from "./types"

export function formatWorkingSetsSummary({
  sets,
  isBodyweight,
  unitSystem,
}: FormatWorkingSetsSummaryInput) {
  const loadGroups: LoadGroup[] = []

  for (const workoutSet of sets) {
    const weightInKg = workoutSet.weightInKg ?? 0
    const lastLoadGroup = loadGroups.at(-1)

    if (lastLoadGroup && lastLoadGroup.weightInKg === weightInKg) {
      lastLoadGroup.reps.push(workoutSet.reps ?? 0)
      continue
    }

    loadGroups.push({
      weightInKg,
      reps: [workoutSet.reps ?? 0],
    })
  }

  return loadGroups
    .map(loadGroup => {
      return formatLoadGroup(loadGroup, isBodyweight, unitSystem)
    })
    .join(" · ")
}
