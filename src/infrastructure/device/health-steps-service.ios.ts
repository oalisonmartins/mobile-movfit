import {
  isHealthDataAvailableAsync,
  queryStatisticsCollectionForQuantity,
  requestAuthorization,
} from "@kingstinct/react-native-healthkit"
import { addDays } from "date-fns"
import type { HealthStepsService } from "@/domain/types/health-steps"
import { toLocalCalendarDay } from "@/utils/dates/to-local-calendar-day"

const STEP_COUNT = "HKQuantityTypeIdentifierStepCount"

export const healthStepsService: HealthStepsService = {
  source: "APPLE_HEALTH",
  isAvailable: isHealthDataAvailableAsync,
  requestPermission: () => requestAuthorization({ toRead: [STEP_COUNT] }),
  readDailySteps: async days => {
    const [firstDay] = days
    const lastDay = days.at(-1)

    if (!firstDay || !lastDay) return []

    const statistics = await queryStatisticsCollectionForQuantity(
      STEP_COUNT,
      ["cumulativeSum"],
      firstDay,
      { day: 1 },
      {
        filter: { date: { startDate: firstDay, endDate: addDays(lastDay, 1) } },
        unit: "count",
      },
    )

    return statistics.flatMap(statistic =>
      statistic.startDate && statistic.sumQuantity
        ? [
            {
              date: toLocalCalendarDay(statistic.startDate),
              steps: Math.round(statistic.sumQuantity.quantity),
            },
          ]
        : [],
    )
  },
}
