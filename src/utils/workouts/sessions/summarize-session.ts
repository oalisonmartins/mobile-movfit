import type { SetTypeOption } from "@/types/set-type"
import type { WorkoutSession } from "@/types/workout-session"
import { findSetTypeOption } from "./find-set-type-option"

const MILLISECONDS_IN_SECOND = 1000

export const summarizeSession = (session: WorkoutSession, options: SetTypeOption[]) => {
  const sets = session.exercises.flatMap(exercise => exercise.sets)
  const workingSets = sets.filter(workoutSet => findSetTypeOption(options, workoutSet.typeId)?.isWorkingSet ?? true)
  const volumeInKg = workingSets.reduce(
    (total, workoutSet) => total + (workoutSet.weightInKg ?? 0) * (workoutSet.reps ?? 0),
    0,
  )
  const endedAt = session.completedAt ? new Date(session.completedAt).getTime() : Date.now()
  const durationInSeconds = Math.max(
    0,
    Math.round((endedAt - new Date(session.startedAt).getTime()) / MILLISECONDS_IN_SECOND),
  )

  return {
    durationInSeconds,
    exercisesCount: session.exercises.length,
    setsCount: sets.length,
    workingSetsCount: workingSets.length,
    volumeInKg,
  }
}
