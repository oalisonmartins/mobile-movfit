import { addDays, startOfWeek } from "date-fns"
import type { WorkoutSession } from "@/types/workout-session"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"

const DAYS_IN_WEEK = 7

export const filterSessionsInWeek = (
  sessions: WorkoutSession[],
  now: Date = nowInTimezone(),
) => {
  const weekStart = startOfWeek(now, { weekStartsOn: 1 })
  const weekEnd = addDays(weekStart, DAYS_IN_WEEK)

  return sessions.filter(session => {
    const finishedAt = new Date(
      session.completedAt ?? session.startedAt,
    ).getTime()

    return finishedAt >= weekStart.getTime() && finishedAt < weekEnd.getTime()
  })
}
