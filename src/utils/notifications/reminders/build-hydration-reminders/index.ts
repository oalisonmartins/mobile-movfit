import { addSeconds, isAfter } from "date-fns"
import {
  DAILY_REMINDER_SCHEDULED_DAYS,
  HYDRATION_REMINDER_TIMES_IN_SECONDS,
  REMINDER_ID_PREFIXES,
} from "@/constants/notifications/reminders"
import { REMINDERS_COPY } from "@/copies/notifications/reminders"
import type { Reminder } from "@/types/reminder"
import { getUpcomingDayStarts } from "@/utils/dates/get-upcoming-day-starts"
import { getExpectedShare } from "./get-expected-share"
import { BuildHydrationRemindersInput } from "./types"

export const buildHydrationReminders = ({
  targetConsumption,
  consumedToday,
  from,
}: BuildHydrationRemindersInput): Reminder[] => {
  const upcomingDayStarts = getUpcomingDayStarts(
    DAILY_REMINDER_SCHEDULED_DAYS,
    from,
  )

  return upcomingDayStarts.flatMap((dayStart, dayIndex) => {
    return HYDRATION_REMINDER_TIMES_IN_SECONDS.flatMap(
      (timeInSeconds, timeIndex) => {
        const scheduledAt = addSeconds(dayStart, timeInSeconds)
        const isOnPace =
          dayIndex === 0 &&
          consumedToday >= targetConsumption * getExpectedShare(timeInSeconds)

        if (isOnPace || !isAfter(scheduledAt, from)) {
          return []
        }

        return [
          {
            id: `${REMINDER_ID_PREFIXES.hydration}${dayIndex}-${timeIndex}`,
            type: "hydration",
            title: REMINDERS_COPY.hydration.title,
            body: REMINDERS_COPY.hydration.body,
            scheduledAt,
          },
        ]
      },
    )
  })
}
