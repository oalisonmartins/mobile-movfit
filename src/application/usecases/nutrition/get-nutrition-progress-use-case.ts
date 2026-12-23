import type { NutritionRepository } from "@/shared/contracts/repositories/nutrition-repository"
import type { NutritionProgress } from "@/shared/types/nutrition-progress"

export class GetNutritionProgressUseCase {
  constructor(
    private readonly nutritionRepository: Pick<
      NutritionRepository,
      "getNutritionProgress"
    >,
  ) {}

  execute(date: string): Promise<NutritionProgress> {
    return this.nutritionRepository.getNutritionProgress(date)
  }
}
