import { addSeconds, isAfter } from "date-fns"
import {
  DAILY_REMINDER_SCHEDULED_DAYS,
  REMINDER_ID_PREFIXES,
  WATER_PACE_END_IN_SECONDS,
  WATER_PACE_START_IN_SECONDS,
  WATER_REMINDER_TIMES_IN_SECONDS,
} from "@/constants/notifications/reminders"
import { REMINDERS_COPY } from "@/copies/notifications/reminders"
import type { Reminder } from "@/types/reminder"
import { getUpcomingDayStarts } from "@/utils/dates/get-upcoming-day-starts"

interface BuildWaterRemindersInput {
  targetConsumption: number
  consumedToday: number
  from: Date
}

const getExpectedShare = (timeInSeconds: number) => {
  const elapsedShare =
    (timeInSeconds - WATER_PACE_START_IN_SECONDS) /
    (WATER_PACE_END_IN_SECONDS - WATER_PACE_START_IN_SECONDS)

  return Math.min(Math.max(elapsedShare, 0), 1)
}

export const buildWaterReminders = ({
  targetConsumption,
  consumedToday,
  from,
}: BuildWaterRemindersInput): Reminder[] =>
  getUpcomingDayStarts(DAILY_REMINDER_SCHEDULED_DAYS, from).flatMap(
    (dayStart, dayIndex) =>
      WATER_REMINDER_TIMES_IN_SECONDS.flatMap((timeInSeconds, timeIndex) => {
        const scheduledAt = addSeconds(dayStart, timeInSeconds)
        const isOnPace =
          dayIndex === 0 &&
          consumedToday >= targetConsumption * getExpectedShare(timeInSeconds)

        if (isOnPace || !isAfter(scheduledAt, from)) {
          return []
        }

        return [
          {
            id: `${REMINDER_ID_PREFIXES.water}${dayIndex}-${timeIndex}`,
            type: "water",
            title: REMINDERS_COPY.water.title,
            body: REMINDERS_COPY.water.body,
            scheduledAt,
          },
        ]
      }),
  )
