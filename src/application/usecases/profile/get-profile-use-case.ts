import type { ProfileRepository } from "@/shared/contracts/repositories/profile-repository"
import type { Profile } from "@/shared/types/profile"

export class GetProfileUseCase {
  constructor(
    private readonly profileRepository: Pick<ProfileRepository, "getProfile">,
  ) {}

  execute(): Promise<Profile> {
    return this.profileRepository.getProfile()
  }
}
