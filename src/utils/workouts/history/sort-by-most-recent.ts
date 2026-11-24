import { WorkoutSession } from "@/types/workout-session"

export const sortWorkoutSessionsByMostRecent = (
  first: WorkoutSession,
  second: WorkoutSession,
) => {
  return (second.completedAt ?? second.startedAt).localeCompare(
    first.completedAt ?? first.startedAt,
  )
}
