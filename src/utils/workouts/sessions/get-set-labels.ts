import type { SetTypeOption } from "@/types/set-type"

interface SetTypeReference {
  typeId: string
}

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
