import type { WorkoutSession } from "@/domain/types/workout-session"
import { createLocalId } from "@/utils/create-local-id"
import { findCatalogExercise } from "@/utils/exercises/find-catalog-exercise"
import { toKilograms } from "@/utils/units/to-kilograms"
import { getPlannedSetTypeIds } from "@/utils/workouts/get-planned-set-type-ids"
import { toProgressionRule } from "@/utils/workouts/progression/to-progression-rule"
import { createSessionSet } from "../create-session-set"
import { CreateSessionFromDayInput } from "./types"

export const createSessionFromDay = ({
  workoutPlanId,
  workoutDay,
  workoutSetTypes,
  unitSystem,
}: CreateSessionFromDayInput): WorkoutSession => {
  return {
    id: createLocalId("session"),
    workoutPlanId,
    workoutDayId: workoutDay.id,
    name: workoutDay.name,
    startedAt: new Date().toISOString(),
    completedAt: null,
    totalRestedTimeInSeconds: 0,
    exercises: workoutDay.exercises
      .slice()
      .sort((a, b) => a.order - b.order)
      .map(exercise => ({
        workoutExerciseId: exercise.id,
        name: exercise.name,
        isBodyweight:
          exercise.isBodyweight ||
          findCatalogExercise(exercise.name)?.isBodyweight === true,
        restTimeInSeconds: exercise.restTimeInSeconds,
        progression: toProgressionRule({
          ...exercise,
          weightIncrementInKg: toKilograms(
            exercise.weightIncrement,
            unitSystem,
          ),
        }),
        sets: getPlannedSetTypeIds(exercise, workoutSetTypes).map(typeId =>
          createSessionSet({ typeId, isPlanned: true }),
        ),
      })),
  }
}
