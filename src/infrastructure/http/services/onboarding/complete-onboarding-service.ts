import { ApiError } from "@/infrastructure/http/errors/api-error"
import type { CompleteOnboardingInput } from "@/infrastructure/http/types/onboarding"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class CompleteOnboardingService {
  async execute(input: CompleteOnboardingInput): Promise<void> {
    try {
      await protectedApi.post<void>("/onboarding/me", input)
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
