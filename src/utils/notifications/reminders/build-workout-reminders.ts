import { addSeconds, isAfter } from "date-fns"
import {
  REMINDER_ID_PREFIXES,
  WORKOUT_REMINDER_SCHEDULED_DAYS,
  WORKOUT_REMINDER_TIME_IN_SECONDS,
} from "@/constants/notifications/reminders"
import { REMINDERS_COPY } from "@/copies/notifications/reminders"
import { WEEK_DAYS } from "@/enums/workout"
import type { Reminder } from "@/types/reminder"
import type { WorkoutDay } from "@/types/workout"
import { getUpcomingDayStarts } from "@/utils/dates/get-upcoming-day-starts"
import { getWeekDayIndex } from "@/utils/dates/get-week-day-index"

interface BuildWorkoutRemindersInput {
  workoutDays: WorkoutDay[]
  hasWorkedOutToday: boolean
  from: Date
}

export const buildWorkoutReminders = ({
  workoutDays,
  hasWorkedOutToday,
  from,
}: BuildWorkoutRemindersInput): Reminder[] =>
  getUpcomingDayStarts(WORKOUT_REMINDER_SCHEDULED_DAYS, from).flatMap(
    (dayStart, dayIndex) => {
      const weekDay = WEEK_DAYS[getWeekDayIndex(dayStart)]
      const workoutDay = workoutDays.find(
        day => !day.isRest && day.weekDay === weekDay,
      )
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
    },
  )
