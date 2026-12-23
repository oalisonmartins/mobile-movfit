import type { ProfileRepository } from "@/shared/contracts/repositories/profile-repository"
import type { Profile, UpdateProfileInput } from "@/shared/types/profile"

export class UpdateProfileUseCase {
  constructor(
    private readonly profileRepository: Pick<
      ProfileRepository,
      "updateProfile"
    >,
  ) {}

  execute(input: UpdateProfileInput): Promise<Profile> {
    return this.profileRepository.updateProfile(input)
  }
}
