import { REMINDER_ID_PREFIXES } from "@/constants/notifications/reminders"
import { REMINDERS_COPY } from "@/copies/notifications/reminders"
import type { Reminder } from "@/types/reminder"
import { getNextDailyOccurrence } from "../get-next-daily-occurrence"
import { BuildMealRemindersInput } from "./types"

export const buildMealReminders = ({
  meals,
  loggedMealIdsToday,
  isCalorieTargetMetToday,
  from,
}: BuildMealRemindersInput): Reminder[] =>
  meals.map(meal => ({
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
  }))
