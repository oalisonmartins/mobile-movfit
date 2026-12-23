import type { PreviewDietPortionsInput } from "@/shared/contracts/inputs/diet"
import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"
import type { DietPortionPlan } from "@/shared/types/diet-portion-plan"

export class PreviewDietPortionsUseCase {
  constructor(
    private readonly dietRepository: Pick<
      DietRepository,
      "previewDietPortions"
    >,
  ) {}

  execute(input: PreviewDietPortionsInput): Promise<DietPortionPlan> {
    return this.dietRepository.previewDietPortions(input)
  }
}
