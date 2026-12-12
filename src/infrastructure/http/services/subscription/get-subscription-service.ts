import { mockDelay, subscriptionMock } from "@/infrastructure/http/api/mocks"

export class GetSubscriptionService {
  // TODO: não há assinatura/checkout no backend (dados mockados)
  async execute() {
    return mockDelay(subscriptionMock)
  }
}
