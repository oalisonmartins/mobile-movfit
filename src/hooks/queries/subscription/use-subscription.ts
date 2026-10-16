import { useQuery } from "@tanstack/react-query"
import { mockDelay, subscriptionMock } from "@/api/mocks"
import { keys } from "@/lib/query/keys"

// TODO: não há assinatura/checkout no backend (dados mockados)
export const useSubscription = () => {
  return useQuery({
    queryKey: keys.subscriptions.all(),
    queryFn: () => mockDelay(subscriptionMock),
  })
}
