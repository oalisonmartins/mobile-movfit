import { protectedApi } from "@/application/lib/protected-api"
import { GetWeightEvolutionUseCase } from "@/application/usecases/weight/get-weight-evolution-use-case"
import { RegisterWeightUseCase } from "@/application/usecases/weight/register-weight-use-case"
import { HttpWeightRepository } from "@/infrastructure/http/repositories/weight-repository"
import type {
  GetWeightEvolutionInput,
  RegisterWeightInput,
} from "@/shared/contracts/inputs/weight"
import type { WeightEvolution, WeightLog } from "@/shared/types/weight"

export class WeightController {
  constructor(
    private readonly getWeightEvolutionUseCase: Pick<
      GetWeightEvolutionUseCase,
      "execute"
    >,
    private readonly registerWeightUseCase: Pick<
      RegisterWeightUseCase,
      "execute"
    >,
  ) {}

  getWeightEvolution(
    input?: GetWeightEvolutionInput,
  ): Promise<WeightEvolution> {
    return this.getWeightEvolutionUseCase.execute(input)
  }

  registerWeight(input: RegisterWeightInput): Promise<WeightLog> {
    return this.registerWeightUseCase.execute(input)
  }
}

const weightRepository = new HttpWeightRepository(protectedApi)
export const weightController = new WeightController(
  new GetWeightEvolutionUseCase(weightRepository),
  new RegisterWeightUseCase(weightRepository),
)
