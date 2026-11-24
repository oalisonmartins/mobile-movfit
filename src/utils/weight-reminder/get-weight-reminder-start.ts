import { WEIGHT_REMINDER_TIME_IN_SECONDS } from "@/constants/notifications/weight-reminder"
import { WeekDay } from "@/enums/workout"
import { getNextWeekDayOccurrence } from "../dates/get-next-week-day-occurrence"
import { toApiDate } from "../dates/to-api-date"

export const getWeightReminderStart = (weekDay: WeekDay) =>
  toApiDate(
    getNextWeekDayOccurrence({
      weekDay,
      timeInSeconds: WEIGHT_REMINDER_TIME_IN_SECONDS,
    }),
  )
