import type { UnitSystem } from "@/domain/enums/profile"
import type { ExerciseProgression } from "@/domain/types/progression"
import type { WorkoutSessionExercise } from "@/domain/types/workout-session"
import { getExerciseProgression } from "@/utils/workouts/progression/get-exercise-progression"
import { bodyweightVariationsMock } from "./bodyweight-variations"

interface BuildProgressionMockInput {
  exercise: WorkoutSessionExercise
  history: WorkoutSessionExercise[]
  workingTypeIds: string[]
  unitSystem: UnitSystem
}

export const buildProgressionMock = ({
  exercise,
  history,
  workingTypeIds,
  unitSystem,
}: BuildProgressionMockInput): ExerciseProgression =>
  getExerciseProgression({
    exercise,
    history,
    workingTypeIds,
    variation: bodyweightVariationsMock[exercise.name.trim().toLowerCase()],
    unitSystem,
  })
