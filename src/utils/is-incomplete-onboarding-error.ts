import { ApiError } from "@/api/errors"

export const isIncompleteOnboardingError = (error: unknown) => {
  return error instanceof ApiError && error.code === "INCOMPLETE_ONBOARDING"
}
