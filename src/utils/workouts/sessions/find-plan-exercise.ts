import type { WorkoutDay } from "@/domain/types/workout"
import type { WorkoutSessionExercise } from "@/domain/types/workout-session"
import { matchesSessionExercise } from "./matches-session-exercise"

export const findPlanExercise = (
  workoutDays: WorkoutDay[],
  sessionExercise: Pick<WorkoutSessionExercise, "workoutExerciseId" | "name">,
) => {
  const exercises = workoutDays.flatMap(workoutDay => workoutDay.exercises)
  const exerciseById = exercises.find(
    exercise => exercise.id === sessionExercise.workoutExerciseId,
  )

  if (exerciseById) {
    return exerciseById
  }

  return exercises.find(exercise =>
    matchesSessionExercise(sessionExercise, {
      workoutExerciseId: exercise.id,
      name: exercise.name,
    }),
  )
}
