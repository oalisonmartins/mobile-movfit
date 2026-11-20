import type { SetTypeOption } from "@/types/set-type"
import type { WorkoutSessionSet } from "@/types/workout-session"

export const isValidSet = (
  workoutSet: WorkoutSessionSet,
  options: SetTypeOption[],
) =>
  options.find(option => option.id === workoutSet.typeId)?.category ===
  "working"
