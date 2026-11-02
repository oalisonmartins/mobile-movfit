import type { WorkoutSetType } from "@/types/set-type"
import type { WorkoutDay } from "@/types/workout"
import type { WorkoutSession } from "@/types/workout-session"
import { createLocalId } from "@/utils/create-local-id"
import { findCatalogExercise } from "@/utils/exercises/find-catalog-exercise"
import { getPlannedSetTypeIds } from "@/utils/workouts/get-planned-set-type-ids"
import { toProgressionRule } from "@/utils/workouts/progression/to-progression-rule"
import { createSessionSet } from "./create-session-set"

interface CreateSessionFromDayParams {
  workoutPlanId: string
  workoutDay: WorkoutDay
  workoutSetTypes: WorkoutSetType[]
}

export const createSessionFromDay = ({
  workoutPlanId,
  workoutDay,
  workoutSetTypes,
}: CreateSessionFromDayParams): WorkoutSession => ({
  id: createLocalId("session"),
  workoutPlanId,
  workoutDayId: workoutDay.id,
  name: workoutDay.name,
  startedAt: new Date().toISOString(),
  completedAt: null,
  totalRestedTimeInSeconds: 0,
  exercises: workoutDay.exercises
    .slice()
    .sort((first, second) => first.order - second.order)
    .map(exercise => ({
      workoutExerciseId: exercise.id,
      name: exercise.name,
      isBodyweight: exercise.isBodyweight || findCatalogExercise(exercise.name)?.isBodyweight === true,
      restTimeInSeconds: exercise.restTimeInSeconds,
      progression: toProgressionRule(exercise),
      sets: getPlannedSetTypeIds(exercise, workoutSetTypes).map(typeId =>
        createSessionSet({ typeId, isPlanned: true }),
      ),
    })),
})
