import { ApiError } from "@/infrastructure/http/errors/api-error"

export const isIncompleteOnboardingError = (error: unknown) => {
  if (error instanceof ApiError && error.code === "INCOMPLETE_ONBOARDING") {
    return true
  }

  return false
}
