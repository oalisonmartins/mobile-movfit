import type { SetTypeOption } from "@/domain/types/set-type"
import { SetTypeReference } from "./types"

export const getSetLabels = (
  sets: SetTypeReference[],
  options: SetTypeOption[],
) => {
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
