import { mockDelay, subscriptionMock } from "@/api/mocks"

const EXPORT_MOCK_DELAY_IN_MS = 800

export const settingsService = {
  // TODO: não há assinatura/checkout no backend (dados mockados)
  getSubscription: () => mockDelay(subscriptionMock),

  // TODO: não há endpoint de exportação de dados
  exportData: () => mockDelay(null, EXPORT_MOCK_DELAY_IN_MS),

  // TODO: não existe endpoint de exclusão de conta
  deleteAccount: () => mockDelay(null),
}
