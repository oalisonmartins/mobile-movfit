import { mockDelay, subscriptionMock } from "@/infrastructure/http/api/mocks"
import type { SubscriptionRepository } from "@/shared/contracts/repositories/subscription-repository"

export class MockSubscriptionRepository implements SubscriptionRepository {
  // TODO: não há assinatura/checkout no backend (dados mockados)
  async getSubscription() {
    return mockDelay(subscriptionMock)
  }
}
