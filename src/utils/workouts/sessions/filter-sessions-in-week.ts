import { addDays, startOfWeek } from "date-fns"
import { DAYS_IN_WEEK } from "@/constants/dates/days-in-week"
import type { WorkoutSession } from "@/domain/types/workout-session"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"

export const filterSessionsInWeek = (
  sessions: WorkoutSession[],
  now: Date = nowInTimezone(),
) => {
  const startWeek = startOfWeek(now, { weekStartsOn: 1 })
  const endWeek = addDays(startWeek, DAYS_IN_WEEK)

  return sessions.filter(session => {
    const finishedAt = new Date(
      session.completedAt ?? session.startedAt,
    ).getTime()

    return finishedAt >= startWeek.getTime() && finishedAt < endWeek.getTime()
  })
}
