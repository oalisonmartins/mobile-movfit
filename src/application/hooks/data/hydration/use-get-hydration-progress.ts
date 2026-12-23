import { useQuery } from "@tanstack/react-query"
import { hydrationController } from "@/application/controllers/hydration-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetHydrationProgress(date: string) {
  return useQuery({
    queryKey: keys.hydrations.progress(date),
    queryFn: () => {
      return hydrationController.getHydrationProgress(date)
    },
  })
}
