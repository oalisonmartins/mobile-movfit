import type { SetTypeOption } from "@/types/set-type"
import type { WorkoutSessionSet } from "@/types/workout-session"

export const getSetLabels = (sets: WorkoutSessionSet[], options: SetTypeOption[]) => {
  let workingSetNumber = 0

  return sets.map(workoutSet => {
    const option = options.find(item => item.id === workoutSet.typeId)

    if (!option || option.shortLabel === "") {
      workingSetNumber++

      return String(workingSetNumber)
    }

    return option.shortLabel
  })
}
