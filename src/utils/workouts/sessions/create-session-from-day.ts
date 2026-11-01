import type { WorkoutDay } from "@/types/workout"
import type { WorkoutSession } from "@/types/workout-session"
import { createLocalId } from "@/utils/create-local-id"
import { createSessionSet } from "./create-session-set"

export const createSessionFromDay = (workoutPlanId: string, workoutDay: WorkoutDay): WorkoutSession => ({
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
      isBodyweight: exercise.isBodyweight,
      restTimeInSeconds: exercise.restTimeInSeconds,
      sets: Array.from({ length: Math.max(exercise.targetSets, 1) }, () => createSessionSet()),
    })),
})
