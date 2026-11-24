import { ApiError } from "@/api/errors"
import type { ErrorCode } from "@/constants/api/error-codes"
import { protectedApi } from "@/lib/axios/protected-api"
import type {
  HealthProfile,
  UpsertHealthProfileInput,
} from "@/types/health-profile"
import { toApiError } from "@/utils/api/to-api-error"

interface HealthProfileResponse {
  healthProfile: HealthProfile
}

const HEALTH_PROFILE_NOT_FOUND = "HEALTH_PROFILE_NOT_FOUND" satisfies ErrorCode

export const healthProfileService = {
  getMine: async () => {
    try {
      const {
        data: { healthProfile },
      } = await protectedApi.get<HealthProfileResponse>("/me/health-profile")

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
  },
  upsert: async (input: UpsertHealthProfileInput) => {
    try {
      const {
        data: { healthProfile },
      } = await protectedApi.put<HealthProfileResponse>(
        "/me/health-profile",
        input,
      )

      return healthProfile
    } catch (error) {
      throw toApiError(error)
    }
  },
  remove: async () => {
    try {
      await protectedApi.delete<void>("/me/health-profile")
    } catch (error) {
      throw toApiError(error)
    }
  },
}
