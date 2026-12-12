import { useQuery } from "@tanstack/react-query"
import { GetSubscriptionService } from "@/infrastructure/http/services/subscription/get-subscription-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useSubscription = () => {
  return useQuery({
    queryKey: keys.subscriptions.all(),
    queryFn: () => new GetSubscriptionService().execute(),
  })
}
