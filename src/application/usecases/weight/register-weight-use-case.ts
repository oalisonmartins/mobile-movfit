import type { RegisterWeightInput } from "@/shared/contracts/inputs/weight"
import type { WeightRepository } from "@/shared/contracts/repositories/weight-repository"
import type { WeightLog } from "@/shared/types/weight"

export class RegisterWeightUseCase {
  constructor(
    private readonly weightRepository: Pick<WeightRepository, "registerWeight">,
  ) {}

  execute(input: RegisterWeightInput): Promise<WeightLog> {
    return this.weightRepository.registerWeight(input)
  }
}
