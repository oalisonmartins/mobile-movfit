import { addSeconds, isAfter } from "date-fns"
import {
  REMINDER_ID_PREFIXES,
  WORKOUT_REMINDER_SCHEDULED_DAYS,
  WORKOUT_REMINDER_TIME_IN_SECONDS,
} from "@/application/constants/notifications/reminders"
import type { Reminder } from "@/application/contracts/reminder"
import { getUpcomingDayStarts } from "@/application/helpers/dates/get-upcoming-day-starts"
import { getWeekDayIndex } from "@/application/helpers/dates/get-week-day-index"
import { REMINDERS_COPY } from "@/presentation/copies/notifications/reminders"
import { WEEK_DAYS } from "@/shared/enums/week-day"
import { BuildWorkoutRemindersInput } from "./types"

export function buildWorkoutReminders({
  workoutDays,
  hasWorkedOutToday,
  from,
}: BuildWorkoutRemindersInput): Reminder[] {
  const upcomingDayStarts = getUpcomingDayStarts(
    WORKOUT_REMINDER_SCHEDULED_DAYS,
    from,
  )

  return upcomingDayStarts.flatMap((dayStart, dayIndex) => {
    const weekDay = WEEK_DAYS[getWeekDayIndex(dayStart)]
    const workoutDay = workoutDays.find(day => {
      return !day.isRest && day.weekDay === weekDay
    })
    const scheduledAt = addSeconds(dayStart, WORKOUT_REMINDER_TIME_IN_SECONDS)
    const isTodayDone = dayIndex === 0 && hasWorkedOutToday

    if (!workoutDay || isTodayDone || !isAfter(scheduledAt, from)) {
      return []
    }

    return [
      {
        id: `${REMINDER_ID_PREFIXES.workout}${dayIndex}`,
        type: "workout",
        title: REMINDERS_COPY.workout.describeTitle(workoutDay.name),
        body: REMINDERS_COPY.workout.describeBody(
          workoutDay.estimatedDurationInSeconds,
        ),
        scheduledAt,
      },
    ]
  })
}
