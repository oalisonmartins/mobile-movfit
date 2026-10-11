import { useQuery } from "@tanstack/react-query"

import { keys } from "./keys"
import { mockDelay, subscriptionMock } from "./mocks"

// TODO(api): não há assinatura/checkout no backend
export const useSubscription = () =>
  useQuery({ queryKey: keys.subscription, queryFn: () => mockDelay(subscriptionMock) })
