import type { BodyMeasurementRepository } from "@/shared/contracts/repositories/body-measurement-repository"
import type { BodyMeasurementLog } from "@/shared/types/body-measurement"

export class GetLatestBodyMeasurementLogUseCase {
  constructor(
    private readonly bodyMeasurementRepository: Pick<
      BodyMeasurementRepository,
      "getLatestBodyMeasurementLog"
    >,
  ) {}

  execute(): Promise<BodyMeasurementLog | null> {
    return this.bodyMeasurementRepository.getLatestBodyMeasurementLog()
  }
}
