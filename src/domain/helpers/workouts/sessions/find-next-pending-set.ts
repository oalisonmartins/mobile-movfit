import type { WorkoutSession } from "@/shared/types/workout-session"

export function findNextPendingSet(
  session: WorkoutSession,
  fromExerciseIndex: number,
) {
  const exerciseIndexes = session.exercises.map((_, index) => {
    return index
  })
  const orderedIndexes = [
    ...exerciseIndexes.filter(index => {
      return index >= fromExerciseIndex
    }),
    ...exerciseIndexes.filter(index => {
      return index < fromExerciseIndex
    }),
  ]

  for (const exerciseIndex of orderedIndexes) {
    const exercise = session.exercises[exerciseIndex]
    const setIndex = exercise.sets.findIndex(workoutSet => {
      return workoutSet.completedAt === null
    })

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
