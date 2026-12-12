import { WorkoutSession } from "@/domain/types/workout-session"
import { UpdateExerciseInput } from "./types"

export const updateExercise = ({
  session,
  exerciseIndex,
  update,
}: UpdateExerciseInput): WorkoutSession => {
  return {
    ...session,
    exercises: session.exercises.map((exercise, index) => {
      if (index === exerciseIndex) {
        return update(exercise)
      }

      return exercise
    }),
  }
}
