import { WEIGHT_REMINDER_TIME_IN_SECONDS } from "@/application/constants/notifications/weight-reminder"
import { getNextWeekDayOccurrence } from "@/application/helpers/dates/get-next-week-day-occurrence"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { WeekDay } from "@/shared/enums/week-day"

export function getWeightReminderStart(weekDay: WeekDay) {
  const nextOccurrence = getNextWeekDayOccurrence({
    weekDay,
    timeInSeconds: WEIGHT_REMINDER_TIME_IN_SECONDS,
  })

  return toApiDate(nextOccurrence)
}
