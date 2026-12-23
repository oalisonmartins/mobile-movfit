import type { CompleteOnboardingInput } from "@/shared/contracts/inputs/onboarding"

export interface OnboardingRepository {
  completeOnboarding(input: CompleteOnboardingInput): Promise<void>
}
