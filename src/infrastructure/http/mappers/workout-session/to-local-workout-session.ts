import type { RemoteWorkoutSessionWithUnitSystem } from "@/infrastructure/http/types/workout-session"
import type { WorkoutSession } from "@/shared/contracts/workout"
import { toKilograms } from "@/shared/helpers/units/to-kilograms"

export function toLocalWorkoutSession({
  session,
  unitSystem,
}: RemoteWorkoutSessionWithUnitSystem): WorkoutSession {
  return {
    id: session.clientId ?? session.id,
    workoutPlanId: session.workoutPlanId,
    workoutDayId: session.workoutDayId,
    name: session.name,
    startedAt: session.startedAt,
    completedAt: session.completedAt,
    totalRestedTimeInSeconds: session.totalRestedTimeInSeconds,
    exercises: session.exercises.map(exercise => {
      return {
        workoutExerciseId: exercise.workoutExerciseId,
        name: exercise.name,
        isBodyweight: exercise.isBodyweight,
        restTimeInSeconds: exercise.restTimeInSeconds,
        sets: exercise.sets.map(workoutSet => {
          return {
            id: workoutSet.id,
            typeId: workoutSet.typeId,
            isPlanned: workoutSet.isPlanned,
            reps: workoutSet.reps,
            weightInKg:
              workoutSet.weight === null
                ? null
                : toKilograms(workoutSet.weight, unitSystem),
            repsInReserve: workoutSet.repsInReserve,
            notes: workoutSet.notes,
            completedAt: workoutSet.completedAt,
          }
        }),
      }
    }),
  }
}
