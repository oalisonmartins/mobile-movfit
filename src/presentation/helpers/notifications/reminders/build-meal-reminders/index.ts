import { REMINDER_ID_PREFIXES } from "@/application/constants/notifications/reminders"
import type { Reminder } from "@/application/contracts/reminder"
import { getNextDailyOccurrence } from "@/application/helpers/notifications/reminders/get-next-daily-occurrence"
import { REMINDERS_COPY } from "@/presentation/copies/notifications/reminders"
import { BuildMealRemindersInput } from "./types"

export function buildMealReminders({
  meals,
  loggedMealIdsToday,
  isCalorieTargetMetToday,
  from,
}: BuildMealRemindersInput): Reminder[] {
  return meals.map(meal => {
    return {
      id: `${REMINDER_ID_PREFIXES.meals}${meal.id}`,
      type: "meal",
      title: REMINDERS_COPY.meal.describeTitle(meal.name),
      body: REMINDERS_COPY.meal.body,
      scheduledAt: getNextDailyOccurrence({
        timeInSeconds: meal.scheduledTimeInSeconds,
        isSkippedToday:
          isCalorieTargetMetToday || loggedMealIdsToday.includes(meal.id),
        from,
      }),
      repeatsDaily: true,
    }
  })
}
