import type { WorkoutDay } from "@/types/workout"
import type { WorkoutSessionExercise } from "@/types/workout-session"
import { matchesSessionExercise } from "./matches-session-exercise"

export const findPlanExercise = (
  workoutDays: WorkoutDay[],
  sessionExercise: Pick<WorkoutSessionExercise, "workoutExerciseId" | "name">,
) => {
  const exercises = workoutDays.flatMap(workoutDay => workoutDay.exercises)

  return (
    exercises.find(
      exercise => exercise.id === sessionExercise.workoutExerciseId,
    ) ??
    exercises.find(exercise =>
      matchesSessionExercise(sessionExercise, {
        workoutExerciseId: exercise.id,
        name: exercise.name,
      }),
    )
  )
}
