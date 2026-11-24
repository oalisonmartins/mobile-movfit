import { ApiError } from "@/api/errors"

export const isIncompleteOnboardingError = (error: unknown) => {
  if (error instanceof ApiError && error.code === "INCOMPLETE_ONBOARDING") {
    return true
  }

  return false
}
