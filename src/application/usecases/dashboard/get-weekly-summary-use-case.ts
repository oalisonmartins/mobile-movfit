import { addDays, isAfter, subDays } from "date-fns"
import { pickProgress } from "@/application/adapters/nutrition"
import type { WeeklySummary } from "@/application/contracts/weekly-summary"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { parseApiDate } from "@/application/helpers/dates/parse-api-date"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import type { HydrationRepository } from "@/shared/contracts/repositories/hydration-repository"
import type { NutritionRepository } from "@/shared/contracts/repositories/nutrition-repository"
import type { WeightRepository } from "@/shared/contracts/repositories/weight-repository"

const DAYS_IN_WEEK = 7

export class GetWeeklySummaryUseCase {
  constructor(
    private readonly nutritionRepository: Pick<
      NutritionRepository,
      "getNutritionProgress"
    >,
    private readonly hydrationRepository: Pick<
      HydrationRepository,
      "getHydrationLogs"
    >,
    private readonly weightRepository: Pick<
      WeightRepository,
      "getWeightEvolution"
    >,
  ) {}

  async execute(weekStart: string): Promise<WeeklySummary> {
    const start = parseApiDate(weekStart)
    const today = nowInTimezone()
    const dates = Array.from({ length: DAYS_IN_WEEK }, (_, index) => {
      return addDays(start, index)
    })
    const weekEnd = toApiDate(dates[dates.length - 1])
    const elapsedDates = dates.filter(date => {
      return !isAfter(date, today)
    })

    const [nutritionByDay, hydrationLogs, weightEvolution] = await Promise.all([
      Promise.all(
        elapsedDates.map(date => {
          return this.nutritionRepository.getNutritionProgress(toApiDate(date))
        }),
      ),
      this.hydrationRepository.getHydrationLogs({
        from: weekStart,
        to: weekEnd,
      }),
      this.weightRepository.getWeightEvolution({
        from: toApiDate(subDays(start, DAYS_IN_WEEK)),
        to: weekEnd,
      }),
    ])

    const days = dates.map((date, index) => {
      const apiDate = toApiDate(date)
      const calories = pickProgress(nutritionByDay[index], "calories")
      const hydrationLog = hydrationLogs.find(log => {
        return toApiDate(parseApiDate(log.date)) === apiDate
      })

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
