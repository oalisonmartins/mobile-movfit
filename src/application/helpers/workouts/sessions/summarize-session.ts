import { MILLISECONDS_IN_SECOND } from "@/application/constants/workout/session/time"
import { isValidSet } from "@/domain/helpers/workouts/sessions/is-valid-set"
import type { SetTypeOption } from "@/shared/types/set-type"
import type { WorkoutSession } from "@/shared/types/workout-session"

export function summarizeSession(
  session: WorkoutSession,
  options: SetTypeOption[],
) {
  const sets = session.exercises.flatMap(exercise => {
    return exercise.sets
  })
  const workingSets = sets.filter(workoutSet => {
    return isValidSet(workoutSet, options)
  })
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
