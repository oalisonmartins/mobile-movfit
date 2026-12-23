import { protectedApi } from "@/application/lib/protected-api"
import { DeleteLocationUseCase } from "@/application/usecases/profile/delete-location-use-case"
import { GetProfileUseCase } from "@/application/usecases/profile/get-profile-use-case"
import { UpdateLocationUseCase } from "@/application/usecases/profile/update-location-use-case"
import { UpdateProfileUseCase } from "@/application/usecases/profile/update-profile-use-case"
import { HttpProfileRepository } from "@/infrastructure/http/repositories/profile-repository"
import type { ApproximateLocation } from "@/shared/types/location"
import type { Profile, UpdateProfileInput } from "@/shared/types/profile"

export class ProfileController {
  constructor(
    private readonly deleteLocationUseCase: Pick<
      DeleteLocationUseCase,
      "execute"
    >,
    private readonly getProfileUseCase: Pick<GetProfileUseCase, "execute">,
    private readonly updateLocationUseCase: Pick<
      UpdateLocationUseCase,
      "execute"
    >,
    private readonly updateProfileUseCase: Pick<
      UpdateProfileUseCase,
      "execute"
    >,
  ) {}

  deleteLocation(): Promise<void> {
    return this.deleteLocationUseCase.execute()
  }

  getProfile(): Promise<Profile> {
    return this.getProfileUseCase.execute()
  }

  updateLocation(location: ApproximateLocation): Promise<void> {
    return this.updateLocationUseCase.execute(location)
  }

  updateProfile(input: UpdateProfileInput): Promise<Profile> {
    return this.updateProfileUseCase.execute(input)
  }
}

const profileRepository = new HttpProfileRepository(protectedApi)
export const profileController = new ProfileController(
  new DeleteLocationUseCase(profileRepository),
  new GetProfileUseCase(profileRepository),
  new UpdateLocationUseCase(profileRepository),
  new UpdateProfileUseCase(profileRepository),
)
