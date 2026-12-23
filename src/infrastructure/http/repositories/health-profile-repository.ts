import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type { HealthProfileResponse } from "@/infrastructure/http/types/health-profile"
import type { ErrorCode } from "@/shared/constants/api/error-codes"
import type {
  HealthProfile,
  UpsertHealthProfileInput,
} from "@/shared/contracts/health"
import type { HealthProfileRepository } from "@/shared/contracts/repositories/health-profile-repository"
import { ApiError } from "@/shared/errors/api-error"

const HEALTH_PROFILE_NOT_FOUND = "HEALTH_PROFILE_NOT_FOUND" satisfies ErrorCode

export class HttpHealthProfileRepository implements HealthProfileRepository {
  constructor(private readonly api: AxiosInstance) {}

  async deleteHealthProfile(): Promise<void> {
    try {
      await this.api.delete<void>("/health-profiles/me")
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getHealthProfile(): Promise<HealthProfile | null> {
    try {
      const {
        data: { healthProfile },
      } = await this.api.get<HealthProfileResponse>("/health-profiles/me")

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

  async upsertHealthProfile(
    input: UpsertHealthProfileInput,
  ): Promise<HealthProfile> {
    try {
      const {
        data: { healthProfile },
      } = await this.api.put<HealthProfileResponse>(
        "/health-profiles/me",
        input,
      )

      return healthProfile
    } catch (error) {
      throw toApiError(error)
    }
  }
}
