import { GetSubscriptionUseCase } from "@/application/usecases/subscription/get-subscription-use-case"
import { MockSubscriptionRepository } from "@/infrastructure/http/api/mocks/subscription-repository"
import type { Subscription } from "@/shared/types/subscription"

export class SubscriptionController {
  constructor(
    private readonly getSubscriptionUseCase: Pick<
      GetSubscriptionUseCase,
      "execute"
    >,
  ) {}

  getSubscription(): Promise<Subscription> {
    return this.getSubscriptionUseCase.execute()
  }
}

const subscriptionRepository = new MockSubscriptionRepository()
export const subscriptionController = new SubscriptionController(
  new GetSubscriptionUseCase(subscriptionRepository),
)
