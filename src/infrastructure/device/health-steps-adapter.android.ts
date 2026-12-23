import { addDays } from "date-fns"
import {
  aggregateRecord,
  getSdkStatus,
  initialize,
  requestPermission,
  SdkAvailabilityStatus,
} from "react-native-health-connect"
import type { HealthStepsAdapter } from "@/shared/contracts/health"
import { toLocalCalendarDay } from "@/shared/helpers/dates/to-local-calendar-day"

async function readDaySteps(day: Date) {
  const { COUNT_TOTAL } = await aggregateRecord({
    recordType: "Steps",
    timeRangeFilter: {
      operator: "between",
      startTime: day.toISOString(),
      endTime: addDays(day, 1).toISOString(),
    },
  })

  return { date: toLocalCalendarDay(day), steps: Math.round(COUNT_TOTAL) }
}

export const healthStepsAdapter: HealthStepsAdapter = {
  source: "HEALTH_CONNECT",
  isAvailable: async () => {
    const status = await getSdkStatus()

    if (status !== SdkAvailabilityStatus.SDK_AVAILABLE) {
      return false
    }

    return initialize()
  },
  requestPermission: async () => {
    const isInitialized = await initialize()

    if (!isInitialized) {
      return false
    }

    const granted = await requestPermission([
      { accessType: "read", recordType: "Steps" },
    ])

    return granted.some(permission => {
      return "recordType" in permission && permission.recordType === "Steps"
    })
  },
  readDailySteps: async days => {
    const dailySteps = []

    for (const day of days) {
      dailySteps.push(await readDaySteps(day))
    }

    return dailySteps
  },
}
