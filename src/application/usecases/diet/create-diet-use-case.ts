import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"
import type { Diet } from "@/shared/types/diet"
import type { DietInput } from "@/shared/types/diet-input"

export class CreateDietUseCase {
  constructor(
    private readonly dietRepository: Pick<DietRepository, "createDiet">,
  ) {}

  execute(input: DietInput): Promise<Diet> {
    return this.dietRepository.createDiet(input)
  }
}
