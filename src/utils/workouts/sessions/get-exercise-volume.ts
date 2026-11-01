import type { SetTypeOption } from "@/types/set-type"
import type { WorkoutSessionExercise } from "@/types/workout-session"
import { findSetTypeOption } from "./find-set-type-option"

export const getExerciseVolume = (exercise: WorkoutSessionExercise, options: SetTypeOption[]) =>
  exercise.sets
    .filter(workoutSet => findSetTypeOption(options, workoutSet.typeId)?.isWorkingSet ?? true)
    .reduce((total, workoutSet) => total + (workoutSet.weightInKg ?? 0) * (workoutSet.reps ?? 0), 0)
