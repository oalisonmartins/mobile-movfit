import type { BodyMeasurementRepository } from "@/shared/contracts/repositories/body-measurement-repository"
import type {
  BodyMeasurementLog,
  CreateBodyMeasurementLogInput,
} from "@/shared/types/body-measurement"

export class CreateBodyMeasurementLogUseCase {
  constructor(
    private readonly bodyMeasurementRepository: Pick<
      BodyMeasurementRepository,
      "createBodyMeasurementLog"
    >,
  ) {}

  execute(input: CreateBodyMeasurementLogInput): Promise<BodyMeasurementLog> {
    return this.bodyMeasurementRepository.createBodyMeasurementLog(input)
  }
}
