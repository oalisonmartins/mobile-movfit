import type { HealthProfileRepository } from "@/shared/contracts/repositories/health-profile-repository"

export class DeleteHealthProfileUseCase {
  constructor(
    private readonly healthProfileRepository: Pick<
      HealthProfileRepository,
      "deleteHealthProfile"
    >,
  ) {}

  execute(): Promise<void> {
    return this.healthProfileRepository.deleteHealthProfile()
  }
}
