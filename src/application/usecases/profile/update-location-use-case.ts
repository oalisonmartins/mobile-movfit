import type { ProfileRepository } from "@/shared/contracts/repositories/profile-repository"
import type { ApproximateLocation } from "@/shared/types/location"

export class UpdateLocationUseCase {
  constructor(
    private readonly profileRepository: Pick<
      ProfileRepository,
      "updateLocation"
    >,
  ) {}

  execute(location: ApproximateLocation): Promise<void> {
    return this.profileRepository.updateLocation(location)
  }
}
