import { addDays, startOfWeek } from "date-fns"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { DAYS_IN_WEEK } from "@/shared/constants/dates/days-in-week"
import type { WorkoutSession } from "@/shared/types/workout-session"

export function filterSessionsInWeek(
  sessions: WorkoutSession[],
  now: Date = nowInTimezone(),
) {
  const startWeek = startOfWeek(now, { weekStartsOn: 1 })
  const endWeek = addDays(startWeek, DAYS_IN_WEEK)

  return sessions.filter(session => {
    const finishedAt = new Date(
      session.completedAt ?? session.startedAt,
    ).getTime()

    return finishedAt >= startWeek.getTime() && finishedAt < endWeek.getTime()
  })
}
