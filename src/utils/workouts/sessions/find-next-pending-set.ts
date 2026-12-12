import type { WorkoutSession } from "@/domain/types/workout-session"

export const findNextPendingSet = (
  session: WorkoutSession,
  fromExerciseIndex: number,
) => {
  const exerciseIndexes = session.exercises.map((_, index) => index)
  const orderedIndexes = [
    ...exerciseIndexes.filter(index => index >= fromExerciseIndex),
    ...exerciseIndexes.filter(index => index < fromExerciseIndex),
  ]

  for (const exerciseIndex of orderedIndexes) {
    const exercise = session.exercises[exerciseIndex]
    const setIndex = exercise.sets.findIndex(
      workoutSet => workoutSet.completedAt === null,
    )

    if (setIndex >= 0) {
      return {
        exerciseIndex,
        setIndex,
        exercise,
        workoutSet: exercise.sets[setIndex],
      }
    }
  }

  return undefined
}
