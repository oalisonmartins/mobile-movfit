import { addSeconds, isAfter } from "date-fns"
import {
  DAILY_REMINDER_SCHEDULED_DAYS,
  REMINDER_ID_PREFIXES,
} from "@/constants/notifications/reminders"
import { REMINDERS_COPY } from "@/copies/notifications/reminders"
import type { DietMeal } from "@/types/diet"
import type { Reminder } from "@/types/reminder"
import { getUpcomingDayStarts } from "@/utils/dates/get-upcoming-day-starts"

interface BuildMealRemindersInput {
  meals: DietMeal[]
  loggedMealIdsToday: string[]
  from: Date
}

export const buildMealReminders = ({
  meals,
  loggedMealIdsToday,
  from,
}: BuildMealRemindersInput): Reminder[] =>
  getUpcomingDayStarts(DAILY_REMINDER_SCHEDULED_DAYS, from).flatMap(
    (dayStart, dayIndex) =>
      meals.flatMap(meal => {
        const scheduledAt = addSeconds(dayStart, meal.scheduledTimeInSeconds)
        const isLoggedToday =
          dayIndex === 0 && loggedMealIdsToday.includes(meal.id)

        if (isLoggedToday || !isAfter(scheduledAt, from)) {
          return []
        }

        return [
          {
            id: `${REMINDER_ID_PREFIXES.meals}${dayIndex}-${meal.id}`,
            type: "meal",
            title: REMINDERS_COPY.meal.describeTitle(meal.name),
            body: REMINDERS_COPY.meal.body,
            scheduledAt,
          },
        ]
      }),
  )
