import { ApiError } from "@/shared/errors/api-error"

export function isIncompleteOnboardingError(error: unknown) {
  if (error instanceof ApiError && error.code === "INCOMPLETE_ONBOARDING") {
    return true
  }

  return false
}
