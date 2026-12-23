import { bodyweightVariations } from "@/application/constants/bodyweight-variations"
import { formatLoad } from "@/application/helpers/units/format-load"
import { getExerciseProgression } from "@/domain/helpers/workouts/progression/get-exercise-progression"
import type { UnitSystem } from "@/shared/enums/profile"
import type { ExerciseProgression } from "@/shared/types/progression"
import type { WorkoutSessionExercise } from "@/shared/types/workout-session"

export interface GetExerciseProgressionInput {
  exercise: WorkoutSessionExercise
  history: WorkoutSessionExercise[]
  workingTypeIds: string[]
  unitSystem: UnitSystem
}

export class GetExerciseProgressionUseCase {
  execute({
    exercise,
    history,
    workingTypeIds,
    unitSystem,
  }: GetExerciseProgressionInput): ExerciseProgression {
    return getExerciseProgression({
      exercise,
      history,
      workingTypeIds,
      formatKg: weightInKg => {
        return formatLoad(weightInKg, unitSystem)
      },
      variation: bodyweightVariations[exercise.name.trim().toLowerCase()],
      unitSystem,
    })
  }
}
