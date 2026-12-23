import type { GetWeightEvolutionInput } from "@/shared/contracts/inputs/weight"
import type { WeightRepository } from "@/shared/contracts/repositories/weight-repository"
import type { WeightEvolution } from "@/shared/types/weight"

export class GetWeightEvolutionUseCase {
  constructor(
    private readonly weightRepository: Pick<
      WeightRepository,
      "getWeightEvolution"
    >,
  ) {}

  execute(input?: GetWeightEvolutionInput): Promise<WeightEvolution> {
    return this.weightRepository.getWeightEvolution(input)
  }
}
