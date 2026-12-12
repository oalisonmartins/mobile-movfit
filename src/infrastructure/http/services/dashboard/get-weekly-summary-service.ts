import { addDays, isAfter, subDays } from "date-fns"
import type { WeeklySummary } from "@/domain/types/weekly-summary"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { toApiDate } from "@/utils/dates/to-api-date"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { GetHydrationLogsService } from "../hydration/get-hydration-logs-service"
import { GetNutritionProgressService } from "../nutrition/get-nutrition-progress-service"
import { GetWeightEvolutionService } from "../weight/get-weight-evolution-service"

const DAYS_IN_WEEK = 7

export class GetWeeklySummaryService {
  async execute(weekStart: string): Promise<WeeklySummary> {
    const start = parseApiDate(weekStart)
    const today = nowInTimezone()
    const dates = Array.from({ length: DAYS_IN_WEEK }, (_, index) =>
      addDays(start, index),
    )
    const weekEnd = toApiDate(dates[dates.length - 1])
    const elapsedDates = dates.filter(date => !isAfter(date, today))

    const getNutritionProgressService = new GetNutritionProgressService()
    const getHydrationLogsService = new GetHydrationLogsService()
    const getWeightEvolutionService = new GetWeightEvolutionService()

    const [nutritionByDay, hydrationLogs, weightEvolution] = await Promise.all([
      Promise.all(
        elapsedDates.map(date =>
          getNutritionProgressService.execute(toApiDate(date)),
        ),
      ),
      getHydrationLogsService.execute({ from: weekStart, to: weekEnd }),
      getWeightEvolutionService.execute({
        from: toApiDate(subDays(start, DAYS_IN_WEEK)),
        to: weekEnd,
      }),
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
  }
}
