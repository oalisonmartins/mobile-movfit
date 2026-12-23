import { protectedApi } from "@/application/lib/protected-api"
import { CompleteOnboardingUseCase } from "@/application/usecases/onboarding/complete-onboarding-use-case"
import { HttpOnboardingRepository } from "@/infrastructure/http/repositories/onboarding-repository"
import type { CompleteOnboardingInput } from "@/shared/contracts/inputs/onboarding"

export class OnboardingController {
  constructor(
    private readonly completeOnboardingUseCase: Pick<
      CompleteOnboardingUseCase,
      "execute"
    >,
  ) {}

  completeOnboarding(input: CompleteOnboardingInput): Promise<void> {
    return this.completeOnboardingUseCase.execute(input)
  }
}

const onboardingRepository = new HttpOnboardingRepository(protectedApi)
export const onboardingController = new OnboardingController(
  new CompleteOnboardingUseCase(onboardingRepository),
)
