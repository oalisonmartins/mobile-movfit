import type { WorkoutSession } from "@/types/workout-session"
import { toApiDate } from "@/utils/dates/to-api-date"

export const findTodaySession = (
  sessions: WorkoutSession[],
  workoutDayId: string,
  today: string,
) =>
  sessions.find(
    session =>
      session.workoutDayId === workoutDayId &&
      session.completedAt !== null &&
      toApiDate(new Date(session.completedAt)) === today,
  ) ?? null
