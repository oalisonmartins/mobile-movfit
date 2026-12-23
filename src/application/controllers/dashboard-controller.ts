import { protectedApi } from "@/application/lib/protected-api"
import { GetWeeklySummaryUseCase } from "@/application/usecases/dashboard/get-weekly-summary-use-case"
import type { WeeklySummary } from "@/domain/types/weekly-summary"
import { HttpHydrationRepository } from "@/infrastructure/http/repositories/hydration-repository"
import { HttpNutritionRepository } from "@/infrastructure/http/repositories/nutrition-repository"
import { HttpWeightRepository } from "@/infrastructure/http/repositories/weight-repository"

export class DashboardController {
  constructor(
    private readonly getWeeklySummaryUseCase: Pick<
      GetWeeklySummaryUseCase,
      "execute"
    >,
  ) {}

  getWeeklySummary(weekStart: string): Promise<WeeklySummary> {
    return this.getWeeklySummaryUseCase.execute(weekStart)
  }
}

const nutritionRepository = new HttpNutritionRepository(protectedApi)
const hydrationRepository = new HttpHydrationRepository(protectedApi)
const weightRepository = new HttpWeightRepository(protectedApi)
export const dashboardController = new DashboardController(
  new GetWeeklySummaryUseCase(
    nutritionRepository,
    hydrationRepository,
    weightRepository,
  ),
)
