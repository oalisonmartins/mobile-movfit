import { MILLISECONDS_IN_SECOND } from "@/constants/workout/session/time"
import type { SetTypeOption } from "@/domain/types/set-type"
import type { WorkoutSession } from "@/domain/types/workout-session"
import { isValidSet } from "./is-valid-set"

export const summarizeSession = (
  session: WorkoutSession,
  options: SetTypeOption[],
) => {
  const sets = session.exercises.flatMap(exercise => exercise.sets)
  const workingSets = sets.filter(workoutSet => isValidSet(workoutSet, options))
  const volumeInKg = workingSets.reduce((total, workoutSet) => {
    return total + (workoutSet.weightInKg ?? 0) * (workoutSet.reps ?? 0)
  }, 0)

  // biome-ignore format: ternário legível
  const endedAt = session.completedAt
    ? new Date(session.completedAt).getTime()
    : Date.now()

  const durationInSeconds = Math.max(
    0,
    Math.round(
      (endedAt - new Date(session.startedAt).getTime()) /
        MILLISECONDS_IN_SECOND,
    ),
  )

  return {
    durationInSeconds,
    exercisesCount: session.exercises.length,
    setsCount: sets.length,
    workingSetsCount: workingSets.length,
    volumeInKg,
  }
}
