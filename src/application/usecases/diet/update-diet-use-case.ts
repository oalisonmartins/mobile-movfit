import type { UpdateDietInput } from "@/shared/contracts/inputs/diet"
import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"
import type { Diet } from "@/shared/types/diet"

export class UpdateDietUseCase {
  constructor(
    private readonly dietRepository: Pick<DietRepository, "updateDiet">,
  ) {}

  execute(input: UpdateDietInput): Promise<Diet> {
    return this.dietRepository.updateDiet(input)
  }
}
