import type { WorkoutDay } from "@/shared/types/workout"
import type { WorkoutSessionExercise } from "@/shared/types/workout-session"
import { matchesSessionExercise } from "./matches-session-exercise"

export function findPlanExercise(
  workoutDays: WorkoutDay[],
  sessionExercise: Pick<WorkoutSessionExercise, "workoutExerciseId" | "name">,
) {
  const exercises = workoutDays.flatMap(workoutDay => {
    return workoutDay.exercises
  })
  const exerciseById = exercises.find(exercise => {
    return exercise.id === sessionExercise.workoutExerciseId
  })

  if (exerciseById) {
    return exerciseById
  }

  return exercises.find(exercise => {
    return matchesSessionExercise(sessionExercise, {
      workoutExerciseId: exercise.id,
      name: exercise.name,
    })
  })
}
