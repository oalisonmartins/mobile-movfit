import { WorkoutSession } from "@/shared/types/workout-session"

export function sortWorkoutSessionsByMostRecent(
  a: WorkoutSession,
  b: WorkoutSession,
) {
  return (b.completedAt ?? b.startedAt).localeCompare(
    a.completedAt ?? a.startedAt,
  )
}
