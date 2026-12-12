import type { Profile, UpdateProfileInput } from "@/domain/types/profile"
import type { ProfileResponse } from "@/infrastructure/http/types/profile"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class UpdateProfileService {
  async execute(input: UpdateProfileInput): Promise<Profile> {
    try {
      const {
        data: { profile },
      } = await protectedApi.patch<ProfileResponse>("/profiles/me", input)

      return profile
    } catch (error) {
      throw toApiError(error)
    }
  }
}
