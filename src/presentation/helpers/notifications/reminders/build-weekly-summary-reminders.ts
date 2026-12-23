import { addWeeks } from "date-fns"
import {
  REMINDER_ID_PREFIXES,
  WEEKLY_SUMMARY_REMINDER_SCHEDULED_COUNT,
  WEEKLY_SUMMARY_REMINDER_TIME_IN_SECONDS,
  WEEKLY_SUMMARY_REMINDER_WEEK_DAY,
} from "@/application/constants/notifications/reminders"
import type { Reminder } from "@/application/contracts/reminder"
import { getNextWeekDayOccurrence } from "@/application/helpers/dates/get-next-week-day-occurrence"
import { REMINDERS_COPY } from "@/presentation/copies/notifications/reminders"

export function buildWeeklySummaryReminders(from: Date): Reminder[] {
  const nextOccurrence = getNextWeekDayOccurrence({
    weekDay: WEEKLY_SUMMARY_REMINDER_WEEK_DAY,
    timeInSeconds: WEEKLY_SUMMARY_REMINDER_TIME_IN_SECONDS,
    from,
  })

  return Array.from(
    { length: WEEKLY_SUMMARY_REMINDER_SCHEDULED_COUNT },
    (_, weekIndex) => {
      return {
        id: `${REMINDER_ID_PREFIXES.weekly}${weekIndex}`,
        type: "summary",
        title: REMINDERS_COPY.weeklySummary.title,
        body: REMINDERS_COPY.weeklySummary.body,
        scheduledAt: addWeeks(nextOccurrence, weekIndex),
      }
    },
  )
}
