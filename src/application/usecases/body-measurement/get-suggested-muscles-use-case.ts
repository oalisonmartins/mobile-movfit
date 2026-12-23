import type { BodyMeasurementRepository } from "@/shared/contracts/repositories/body-measurement-repository"
import type { SuggestedMuscles } from "@/shared/types/body-measurement"

export class GetSuggestedMusclesUseCase {
  constructor(
    private readonly bodyMeasurementRepository: Pick<
      BodyMeasurementRepository,
      "getSuggestedMuscles"
    >,
  ) {}

  execute(): Promise<SuggestedMuscles["suggestedMuscles"]> {
    return this.bodyMeasurementRepository.getSuggestedMuscles()
  }
}
