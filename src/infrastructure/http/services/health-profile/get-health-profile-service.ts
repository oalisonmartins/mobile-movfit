import type { ErrorCode } from "@/constants/api/error-codes"
import type { HealthProfile } from "@/domain/types/health-profile"
import { ApiError } from "@/infrastructure/http/errors/api-error"
import type { HealthProfileResponse } from "@/infrastructure/http/types/health-profile"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

const HEALTH_PROFILE_NOT_FOUND = "HEALTH_PROFILE_NOT_FOUND" satisfies ErrorCode

export class GetHealthProfileService {
  async execute(): Promise<HealthProfile | null> {
    try {
      const {
        data: { healthProfile },
      } = await protectedApi.get<HealthProfileResponse>("/health-profiles/me")

      return healthProfile
    } catch (error) {
      const apiError = toApiError(error)

      if (
        apiError instanceof ApiError &&
        apiError.code === HEALTH_PROFILE_NOT_FOUND
      ) {
        return null
      }

      throw apiError
    }
  }
}
