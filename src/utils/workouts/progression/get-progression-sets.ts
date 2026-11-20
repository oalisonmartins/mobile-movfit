import type { WorkoutSessionExercise } from "@/types/workout-session"

const EXCLUDED_SET_TYPE_IDS = ["DROP_SET"]

export const getProgressionSets = (
  exercise: WorkoutSessionExercise,
  workingTypeIds: string[],
) =>
  exercise.sets.filter(
    workoutSet =>
      workoutSet.completedAt !== null &&
      workoutSet.reps !== null &&
      workingTypeIds.includes(workoutSet.typeId) &&
      !EXCLUDED_SET_TYPE_IDS.includes(workoutSet.typeId),
  )
