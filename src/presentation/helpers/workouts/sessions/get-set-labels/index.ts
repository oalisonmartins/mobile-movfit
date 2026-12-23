import type { SetTypeOption } from "@/shared/contracts/workout"
import { SetTypeReference } from "./types"

export function getSetLabels(
  sets: SetTypeReference[],
  options: SetTypeOption[],
) {
  let workingSetNumber = 0

  return sets.map(workoutSet => {
    const option = options.find(item => {
      return item.id === workoutSet.typeId
    })

    if (!option || option.shortLabel === "") {
      workingSetNumber++

      return String(workingSetNumber)
    }

    return option.shortLabel
  })
}
