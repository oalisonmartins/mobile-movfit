import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"
import type { DietMeal } from "@/shared/types/diet"

export class GetDietMealsUseCase {
  constructor(
    private readonly dietRepository: Pick<DietRepository, "getDietMeals">,
  ) {}

  execute(dietId: string): Promise<DietMeal[]> {
    return this.dietRepository.getDietMeals(dietId)
  }
}
