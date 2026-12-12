import type { WorkoutSession } from "@/domain/types/workout-session"
import type { RemoteWorkoutSessionWithUnitSystem } from "@/infrastructure/http/types/workout-session"
import { toKilograms } from "@/utils/units/to-kilograms"

export const toLocalWorkoutSession = ({
  session,
  unitSystem,
}: RemoteWorkoutSessionWithUnitSystem): WorkoutSession => ({
  id: session.clientId ?? session.id,
  workoutPlanId: session.workoutPlanId,
  workoutDayId: session.workoutDayId,
  name: session.name,
  startedAt: session.startedAt,
  completedAt: session.completedAt,
  totalRestedTimeInSeconds: session.totalRestedTimeInSeconds,
  exercises: session.exercises.map(exercise => ({
    workoutExerciseId: exercise.workoutExerciseId,
    name: exercise.name,
    isBodyweight: exercise.isBodyweight,
    restTimeInSeconds: exercise.restTimeInSeconds,
    sets: exercise.sets.map(workoutSet => ({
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
    })),
  })),
})
