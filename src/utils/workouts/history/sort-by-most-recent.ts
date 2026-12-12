import { WorkoutSession } from "@/domain/types/workout-session"

export const sortWorkoutSessionsByMostRecent = (
  a: WorkoutSession,
  b: WorkoutSession,
) => {
  return (b.completedAt ?? b.startedAt).localeCompare(
    a.completedAt ?? a.startedAt,
  )
}
