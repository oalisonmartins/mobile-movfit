import {
  HYDRATION_REMINDER_TIMES_IN_SECONDS,
  REMINDER_ID_PREFIXES,
} from "@/constants/notifications/reminders"
import type { Reminder } from "@/domain/types/reminder"
import { REMINDERS_COPY } from "@/presentation/copies/notifications/reminders"
import { getNextDailyOccurrence } from "../get-next-daily-occurrence"
import { getExpectedShare } from "./get-expected-share"
import { BuildHydrationRemindersInput } from "./types"

export const buildHydrationReminders = ({
  targetConsumption,
  consumedToday,
  from,
}: BuildHydrationRemindersInput): Reminder[] =>
  HYDRATION_REMINDER_TIMES_IN_SECONDS.map((timeInSeconds, timeIndex) => ({
    id: `${REMINDER_ID_PREFIXES.hydration}${timeIndex}`,
    type: "hydration",
    title: REMINDERS_COPY.hydration.title,
    body: REMINDERS_COPY.hydration.body,
    scheduledAt: getNextDailyOccurrence({
      timeInSeconds,
      isSkippedToday:
        consumedToday >= targetConsumption * getExpectedShare(timeInSeconds),
      from,
    }),
    repeatsDaily: true,
  }))
