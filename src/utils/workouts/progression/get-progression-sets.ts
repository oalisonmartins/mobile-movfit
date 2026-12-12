import { EXCLUDED_SET_TYPE_IDS } from "@/constants/progression"
import type { WorkoutSessionExercise } from "@/domain/types/workout-session"

export const getProgressionSets = (
  exercise: WorkoutSessionExercise,
  workingTypeIds: string[],
) => {
  return exercise.sets.filter(
    workoutSet =>
      workoutSet.completedAt !== null &&
      workoutSet.reps !== null &&
      workingTypeIds.includes(workoutSet.typeId) &&
      !EXCLUDED_SET_TYPE_IDS.includes(workoutSet.typeId),
  )
}
