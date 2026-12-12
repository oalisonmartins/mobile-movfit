import type { WorkoutSessionWithUnitSystem } from "@/infrastructure/http/types/workout-session"
import { fromKilograms } from "@/utils/units/from-kilograms"

export const toCreateWorkoutSessionBody = ({
  session,
  unitSystem,
}: WorkoutSessionWithUnitSystem) => ({
  clientId: session.id,
  workoutDayId: session.workoutDayId,
  startedAt: session.startedAt,
  completedAt: session.completedAt,
  totalRestedTimeInSeconds: Math.round(session.totalRestedTimeInSeconds),
  exercises: session.exercises.map(exercise => ({
    workoutExerciseId: exercise.workoutExerciseId,
    sets: exercise.sets.map(workoutSet => ({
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
    })),
  })),
})
