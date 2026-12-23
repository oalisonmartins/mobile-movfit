import { toApiDate } from "@/application/helpers/dates/to-api-date"
import type { WorkoutSession } from "@/shared/types/workout-session"

export function findTodaySession(
  sessions: WorkoutSession[],
  workoutDayId: string,
  today: string,
) {
  const todaySession = sessions.find(session => {
    return (
      session.workoutDayId === workoutDayId &&
      session.completedAt !== null &&
      toApiDate(new Date(session.completedAt)) === today
    )
  })

  return todaySession ?? null
}
