import type {
  HealthProfile,
  UpsertHealthProfileInput,
} from "@/domain/types/health-profile"
import type { HealthProfileResponse } from "@/infrastructure/http/types/health-profile"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class UpsertHealthProfileService {
  async execute(input: UpsertHealthProfileInput): Promise<HealthProfile> {
    try {
      const {
        data: { healthProfile },
      } = await protectedApi.put<HealthProfileResponse>(
        "/health-profiles/me",
        input,
      )

      return healthProfile
    } catch (error) {
      throw toApiError(error)
    }
  }
}
