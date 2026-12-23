import { protectedApi } from "@/application/lib/protected-api"
import { CreateBodyMeasurementLogUseCase } from "@/application/usecases/body-measurement/create-body-measurement-log-use-case"
import { GetBodyMeasurementsEvolutionUseCase } from "@/application/usecases/body-measurement/get-body-measurements-evolution-use-case"
import { GetLatestBodyMeasurementLogUseCase } from "@/application/usecases/body-measurement/get-latest-body-measurement-log-use-case"
import { GetSuggestedMusclesUseCase } from "@/application/usecases/body-measurement/get-suggested-muscles-use-case"
import { HttpBodyMeasurementRepository } from "@/infrastructure/http/repositories/body-measurement-repository"
import type { GetBodyMeasurementsEvolutionInput } from "@/shared/contracts/inputs/body-measurement"
import type {
  BodyMeasurementLog,
  BodyMeasurementsEvolution,
  CreateBodyMeasurementLogInput,
  SuggestedMuscles,
} from "@/shared/types/body-measurement"

export class BodyMeasurementController {
  constructor(
    private readonly createBodyMeasurementLogUseCase: Pick<
      CreateBodyMeasurementLogUseCase,
      "execute"
    >,
    private readonly getBodyMeasurementsEvolutionUseCase: Pick<
      GetBodyMeasurementsEvolutionUseCase,
      "execute"
    >,
    private readonly getLatestBodyMeasurementLogUseCase: Pick<
      GetLatestBodyMeasurementLogUseCase,
      "execute"
    >,
    private readonly getSuggestedMusclesUseCase: Pick<
      GetSuggestedMusclesUseCase,
      "execute"
    >,
  ) {}

  createBodyMeasurementLog(
    input: CreateBodyMeasurementLogInput,
  ): Promise<BodyMeasurementLog> {
    return this.createBodyMeasurementLogUseCase.execute(input)
  }

  getBodyMeasurementsEvolution(
    input: GetBodyMeasurementsEvolutionInput,
  ): Promise<BodyMeasurementsEvolution> {
    return this.getBodyMeasurementsEvolutionUseCase.execute(input)
  }

  getLatestBodyMeasurementLog(): Promise<BodyMeasurementLog | null> {
    return this.getLatestBodyMeasurementLogUseCase.execute()
  }

  getSuggestedMuscles(): Promise<SuggestedMuscles["suggestedMuscles"]> {
    return this.getSuggestedMusclesUseCase.execute()
  }
}

const bodyMeasurementRepository = new HttpBodyMeasurementRepository(
  protectedApi,
)
export const bodyMeasurementController = new BodyMeasurementController(
  new CreateBodyMeasurementLogUseCase(bodyMeasurementRepository),
  new GetBodyMeasurementsEvolutionUseCase(bodyMeasurementRepository),
  new GetLatestBodyMeasurementLogUseCase(bodyMeasurementRepository),
  new GetSuggestedMusclesUseCase(bodyMeasurementRepository),
)
