import {
  HYDRATION_REMINDER_TIMES_IN_SECONDS,
  REMINDER_ID_PREFIXES,
} from "@/application/constants/notifications/reminders"
import type { Reminder } from "@/application/contracts/reminder"
import { getNextDailyOccurrence } from "@/application/helpers/notifications/reminders/get-next-daily-occurrence"
import { REMINDERS_COPY } from "@/presentation/copies/notifications/reminders"
import { getExpectedShare } from "./get-expected-share"
import { BuildHydrationRemindersInput } from "./types"

export function buildHydrationReminders({
  targetConsumption,
  consumedToday,
  from,
}: BuildHydrationRemindersInput): Reminder[] {
  return HYDRATION_REMINDER_TIMES_IN_SECONDS.map((timeInSeconds, timeIndex) => {
    return {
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
    }
  })
}
