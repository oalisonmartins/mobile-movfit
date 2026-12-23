import type { CompleteOnboardingInput } from "@/shared/contracts/inputs/onboarding"
import type { OnboardingRepository } from "@/shared/contracts/repositories/onboarding-repository"

export class CompleteOnboardingUseCase {
  constructor(
    private readonly onboardingRepository: Pick<
      OnboardingRepository,
      "completeOnboarding"
    >,
  ) {}

  execute(input: CompleteOnboardingInput): Promise<void> {
    return this.onboardingRepository.completeOnboarding(input)
  }
}
