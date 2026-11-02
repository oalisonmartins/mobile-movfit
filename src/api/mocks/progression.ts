import type { ExerciseProgression } from "@/types/progression"
import type { WorkoutSessionExercise } from "@/types/workout-session"
import { getExerciseProgression } from "@/utils/workouts/progression/get-exercise-progression"
import { bodyweightVariationsMock } from "./bodyweight-variations"

interface BuildProgressionMockInput {
  exercise: WorkoutSessionExercise
  history: WorkoutSessionExercise[]
  workingTypeIds: string[]
}

export const buildProgressionMock = ({
  exercise,
  history,
  workingTypeIds,
}: BuildProgressionMockInput): ExerciseProgression =>
  getExerciseProgression({
    exercise,
    history,
    workingTypeIds,
    variation: bodyweightVariationsMock[exercise.name.trim().toLowerCase()],
  })
