import type { ProfileRepository } from "@/shared/contracts/repositories/profile-repository"

export class DeleteLocationUseCase {
  constructor(
    private readonly profileRepository: Pick<
      ProfileRepository,
      "deleteLocation"
    >,
  ) {}

  execute(): Promise<void> {
    return this.profileRepository.deleteLocation()
  }
}
