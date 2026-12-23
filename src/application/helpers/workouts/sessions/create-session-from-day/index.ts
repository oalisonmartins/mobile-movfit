import { uuid } from "expo"
import { findCatalogExercise } from "@/application/helpers/exercises/find-catalog-exercise"
import { createSessionSet } from "@/application/helpers/workouts/sessions/create-session-set"
import { getPlannedSetTypeIds } from "@/domain/helpers/workouts/get-planned-set-type-ids"
import { toProgressionRule } from "@/domain/helpers/workouts/progression/to-progression-rule"
import { toKilograms } from "@/shared/helpers/units/to-kilograms"
import type { WorkoutSession } from "@/shared/types/workout-session"
import { CreateSessionFromDayInput } from "./types"

export function createSessionFromDay({
  workoutPlanId,
  workoutDay,
  workoutSetTypes,
  unitSystem,
}: CreateSessionFromDayInput): WorkoutSession {
  return {
    id: uuid.v4(),
    workoutPlanId,
    workoutDayId: workoutDay.id,
    name: workoutDay.name,
    startedAt: new Date().toISOString(),
    completedAt: null,
    totalRestedTimeInSeconds: 0,
    exercises: workoutDay.exercises
      .slice()
      .sort((a, b) => {
        return a.order - b.order
      })
      .map(exercise => {
        return {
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
          sets: getPlannedSetTypeIds(exercise, workoutSetTypes).map(typeId => {
            return createSessionSet({ typeId, isPlanned: true })
          }),
        }
      }),
  }
}
