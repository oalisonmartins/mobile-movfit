import type { GetBodyMeasurementsEvolutionInput } from "@/shared/contracts/inputs/body-measurement"
import type { BodyMeasurementRepository } from "@/shared/contracts/repositories/body-measurement-repository"
import type { BodyMeasurementsEvolution } from "@/shared/types/body-measurement"

export class GetBodyMeasurementsEvolutionUseCase {
  constructor(
    private readonly bodyMeasurementRepository: Pick<
      BodyMeasurementRepository,
      "getBodyMeasurementsEvolution"
    >,
  ) {}

  execute(
    input: GetBodyMeasurementsEvolutionInput,
  ): Promise<BodyMeasurementsEvolution> {
    return this.bodyMeasurementRepository.getBodyMeasurementsEvolution(input)
  }
}
