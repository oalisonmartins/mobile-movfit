import { useQuery } from "@tanstack/react-query"
import { hydrationController } from "@/application/controllers/hydration-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetHydrationLogs(from: string, to: string) {
  return useQuery({
    queryKey: keys.hydrations.logs(from, to),
    queryFn: () => {
      return hydrationController.getHydrationLogs({ from, to })
    },
  })
}
