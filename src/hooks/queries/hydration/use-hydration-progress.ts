import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { hydrationService } from "@/services/hydration-service"

export const useHydrationProgress = (date: string) =>
  useQuery({
    queryKey: keys.hydrations.progress(date),
    queryFn: () => hydrationService.getProgress(date),
  })
