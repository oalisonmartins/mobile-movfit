import { WEIGHT_REMINDER_TIME_IN_SECONDS } from "@/constants/notifications/weight-reminder"
import { WeekDay } from "@/domain/enums/workout"
import { getNextWeekDayOccurrence } from "../dates/get-next-week-day-occurrence"
import { toApiDate } from "../dates/to-api-date"

export const getWeightReminderStart = (weekDay: WeekDay) => {
  const nextOccurrence = getNextWeekDayOccurrence({
    weekDay,
    timeInSeconds: WEIGHT_REMINDER_TIME_IN_SECONDS,
  })

  return toApiDate(nextOccurrence)
}
