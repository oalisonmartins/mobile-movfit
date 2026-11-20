import { WorkoutDay } from "@/types/workout"
import { formatDurationFromSeconds } from "../dates/format-duration-from-seconds"
import { pluralExercises } from "../plural-exercises"

export const describeWorkoutDay = (workoutDay: WorkoutDay | undefined) => {
  if (!workoutDay || workoutDay.isRest) {
    return "Recuperação"
  }

  const exercises = pluralExercises(workoutDay.exercises.length)
  const duration = formatDurationFromSeconds(
    workoutDay.estimatedDurationInSeconds,
  )

  return `${exercises} · ${duration}`
}
