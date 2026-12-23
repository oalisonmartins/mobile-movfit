import type { SubscriptionRepository } from "@/shared/contracts/repositories/subscription-repository"
import type { Subscription } from "@/shared/types/subscription"

export class GetSubscriptionUseCase {
  constructor(
    private readonly subscriptionRepository: Pick<
      SubscriptionRepository,
      "getSubscription"
    >,
  ) {}

  execute(): Promise<Subscription> {
    return this.subscriptionRepository.getSubscription()
  }
}
