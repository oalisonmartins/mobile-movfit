import { protectedApi } from "@/application/lib/protected-api"
import { DeleteHealthProfileUseCase } from "@/application/usecases/health-profile/delete-health-profile-use-case"
import { GetHealthProfileUseCase } from "@/application/usecases/health-profile/get-health-profile-use-case"
import { UpsertHealthProfileUseCase } from "@/application/usecases/health-profile/upsert-health-profile-use-case"
import { HttpHealthProfileRepository } from "@/infrastructure/http/repositories/health-profile-repository"
import type {
  HealthProfile,
  UpsertHealthProfileInput,
} from "@/shared/types/health-profile"

export class HealthProfileController {
  constructor(
    private readonly deleteHealthProfileUseCase: Pick<
      DeleteHealthProfileUseCase,
      "execute"
    >,
    private readonly getHealthProfileUseCase: Pick<
      GetHealthProfileUseCase,
      "execute"
    >,
    private readonly upsertHealthProfileUseCase: Pick<
      UpsertHealthProfileUseCase,
      "execute"
    >,
  ) {}

  deleteHealthProfile(): Promise<void> {
    return this.deleteHealthProfileUseCase.execute()
  }

  getHealthProfile(): Promise<HealthProfile | null> {
    return this.getHealthProfileUseCase.execute()
  }

  upsertHealthProfile(input: UpsertHealthProfileInput): Promise<HealthProfile> {
    return this.upsertHealthProfileUseCase.execute(input)
  }
}

const healthProfileRepository = new HttpHealthProfileRepository(protectedApi)
export const healthProfileController = new HealthProfileController(
  new DeleteHealthProfileUseCase(healthProfileRepository),
  new GetHealthProfileUseCase(healthProfileRepository),
  new UpsertHealthProfileUseCase(healthProfileRepository),
)
