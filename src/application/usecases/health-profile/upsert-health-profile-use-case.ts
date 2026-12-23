import type { HealthProfileRepository } from "@/shared/contracts/repositories/health-profile-repository"
import type {
  HealthProfile,
  UpsertHealthProfileInput,
} from "@/shared/types/health-profile"

export class UpsertHealthProfileUseCase {
  constructor(
    private readonly healthProfileRepository: Pick<
      HealthProfileRepository,
      "upsertHealthProfile"
    >,
  ) {}

  execute(input: UpsertHealthProfileInput): Promise<HealthProfile> {
    return this.healthProfileRepository.upsertHealthProfile(input)
  }
}
