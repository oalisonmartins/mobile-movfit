import type { SetTypeOption } from "@/shared/types/set-type"
import type { WorkoutSessionSet } from "@/shared/types/workout-session"

export function isValidSet(
  workoutSet: WorkoutSessionSet,
  options: SetTypeOption[],
) {
  const option = options.find(currentOption => {
    return currentOption.id === workoutSet.typeId
  })

  if (option?.category === "working") {
    return true
  }

  return false
}
