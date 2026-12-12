import type { SetTypeOption } from "@/domain/types/set-type"
import type { WorkoutSessionSet } from "@/domain/types/workout-session"

export const isValidSet = (
  workoutSet: WorkoutSessionSet,
  options: SetTypeOption[],
) => {
  const option = options.find(currentOption => {
    return currentOption.id === workoutSet.typeId
  })

  if (option?.category === "working") {
    return true
  }

  return false
}
