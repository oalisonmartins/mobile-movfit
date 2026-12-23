import type { HealthProfileRepository } from "@/shared/contracts/repositories/health-profile-repository"
import type { HealthProfile } from "@/shared/types/health-profile"

export class GetHealthProfileUseCase {
  constructor(
    private readonly healthProfileRepository: Pick<
      HealthProfileRepository,
      "getHealthProfile"
    >,
  ) {}

  execute(): Promise<HealthProfile | null> {
    return this.healthProfileRepository.getHealthProfile()
  }
}
