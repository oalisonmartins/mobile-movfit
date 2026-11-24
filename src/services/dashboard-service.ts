import { addDays, isAfter, subDays } from "date-fns"
import type { WeeklySummary } from "@/types/weekly-summary"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { toApiDate } from "@/utils/dates/to-api-date"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { hydrationService } from "./hydration-service"
import { nutritionService } from "./nutrition-service"
import { weightService } from "./weight-service"

const DAYS_IN_WEEK = 7

export const dashboardService = {
  getWeeklySummary: async (weekStart: string): Promise<WeeklySummary> => {
    const start = parseApiDate(weekStart)
    const today = nowInTimezone()
    const dates = Array.from({ length: DAYS_IN_WEEK }, (_, index) =>
      addDays(start, index),
    )
    const weekEnd = toApiDate(dates[dates.length - 1])
    const elapsedDates = dates.filter(date => !isAfter(date, today))

    const [nutritionByDay, hydrationLogs, weightEvolution] = await Promise.all([
      Promise.all(
        elapsedDates.map(date => nutritionService.getProgress(toApiDate(date))),
      ),
      hydrationService.getLogs(weekStart, weekEnd),
      weightService.getEvolution(
        toApiDate(subDays(start, DAYS_IN_WEEK)),
        weekEnd,
      ),
    ])

    const days = dates.map((date, index) => {
      const apiDate = toApiDate(date)
      const calories = pickProgress(nutritionByDay[index], "calories")
      const hydrationLog = hydrationLogs.find(
        log => toApiDate(parseApiDate(log.date)) === apiDate,
      )

      return {
        date: apiDate,
        isFuture: isAfter(date, today),
        calories: calories
          ? { consumed: calories.consumed, target: calories.target }
          : null,
        hydration: hydrationLog
          ? {
              consumed: hydrationLog.totalConsumed,
              target: hydrationLog.targetConsumption,
            }
          : null,
      }
    })

    return {
      days,
      weightHistory: weightEvolution.history,
      unitSystem: weightEvolution.unitSystem,
    }
  },
}
