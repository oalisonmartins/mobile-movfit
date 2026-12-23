import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type { CompleteOnboardingInput } from "@/shared/contracts/inputs/onboarding"
import type { OnboardingRepository } from "@/shared/contracts/repositories/onboarding-repository"
import { ApiError } from "@/shared/errors/api-error"

export class HttpOnboardingRepository implements OnboardingRepository {
  constructor(private readonly api: AxiosInstance) {}

  async completeOnboarding(input: CompleteOnboardingInput): Promise<void> {
    try {
      await this.api.post<void>("/onboarding/me", input)
    } catch (error) {
      const apiError = toApiError(error)

      if (
        apiError instanceof ApiError &&
        apiError.code === "ONBOARDING_ALREADY_COMPLETED"
      ) {
        return
      }

      throw apiError
    }
  }
}
