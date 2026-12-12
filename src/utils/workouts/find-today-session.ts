import type { WorkoutSession } from "@/domain/types/workout-session"
import { toApiDate } from "@/utils/dates/to-api-date"

export const findTodaySession = (
  sessions: WorkoutSession[],
  workoutDayId: string,
  today: string,
) => {
  const todaySession = sessions.find(
    session =>
      session.workoutDayId === workoutDayId &&
      session.completedAt !== null &&
      toApiDate(new Date(session.completedAt)) === today,
  )

  return todaySession ?? null
}
