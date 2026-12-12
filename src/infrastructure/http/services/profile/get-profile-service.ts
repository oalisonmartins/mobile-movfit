import type { Profile } from "@/domain/types/profile"
import type { ProfileResponse } from "@/infrastructure/http/types/profile"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetProfileService {
  async execute(): Promise<Profile> {
    try {
      const {
        data: { profile },
      } = await protectedApi.get<ProfileResponse>("/profiles/me")

      return profile
    } catch (error) {
      throw toApiError(error)
    }
  }
}
