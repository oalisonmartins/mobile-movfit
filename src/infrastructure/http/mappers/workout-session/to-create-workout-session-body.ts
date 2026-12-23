import type { WorkoutSessionWithUnitSystem } from "@/shared/contracts/repositories/workout-session-repository"
import { fromKilograms } from "@/shared/helpers/units/from-kilograms"

export function toCreateWorkoutSessionBody({
  session,
  unitSystem,
}: WorkoutSessionWithUnitSystem) {
  return {
    clientId: session.id,
    workoutDayId: session.workoutDayId,
    startedAt: session.startedAt,
    completedAt: session.completedAt,
    totalRestedTimeInSeconds: Math.round(session.totalRestedTimeInSeconds),
    exercises: session.exercises.map(exercise => {
      return {
        workoutExerciseId: exercise.workoutExerciseId,
        sets: exercise.sets.map(workoutSet => {
          return {
            typeId: workoutSet.typeId,
            isPlanned: workoutSet.isPlanned,
            reps: workoutSet.reps,
            weight:
              workoutSet.weightInKg === null
                ? null
                : fromKilograms(workoutSet.weightInKg, unitSystem),
            repsInReserve: workoutSet.repsInReserve,
            notes: workoutSet.notes,
            completedAt: workoutSet.completedAt,
          }
        }),
      }
    }),
  }
}
