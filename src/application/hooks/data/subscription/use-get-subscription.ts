import { useQuery } from "@tanstack/react-query"
import { subscriptionController } from "@/application/controllers/subscription-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetSubscription() {
  return useQuery({
    queryKey: keys.subscriptions.all(),
    queryFn: () => {
      return subscriptionController.getSubscription()
    },
  })
}
