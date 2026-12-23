import { EXCLUDED_SET_TYPE_IDS } from "@/domain/constants/progression"
import type { WorkoutSessionExercise } from "@/shared/types/workout-session"

export function getProgressionSets(
  exercise: WorkoutSessionExercise,
  workingTypeIds: string[],
) {
  return exercise.sets.filter(workoutSet => {
    return (
      workoutSet.completedAt !== null &&
      workoutSet.reps !== null &&
      workingTypeIds.includes(workoutSet.typeId) &&
      !EXCLUDED_SET_TYPE_IDS.includes(workoutSet.typeId)
    )
  })
}
