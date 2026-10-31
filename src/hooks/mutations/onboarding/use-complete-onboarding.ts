import { useMutation } from "@tanstack/react-query"
import { ApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { CompleteOnboardingInput } from "@/types/onboarding"
import { toApiError } from "@/utils/to-api-error"

export const useCompleteOnboarding = () => {
  return useMutation({
    mutationFn: async (input: CompleteOnboardingInput) => {
      try {
        await protectedApi.post<void>("/onboarding", input)
      } catch (err) {
        const error = toApiError(err)

        if (error instanceof ApiError && error.code === "ONBOARDING_ALREADY_COMPLETED") {
          return
        }

        throw error
      }
    },
  })
}
