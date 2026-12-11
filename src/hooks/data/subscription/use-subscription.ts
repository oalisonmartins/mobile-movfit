import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { settingsService } from "@/services/settings-service"

export const useSubscription = () => {
  return useQuery({
    queryKey: keys.subscriptions.all(),
    queryFn: settingsService.getSubscription,
  })
}
