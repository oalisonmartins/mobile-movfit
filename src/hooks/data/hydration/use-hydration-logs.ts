import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { hydrationService } from "@/services/hydration-service"

export const useHydrationLogs = (from: string, to: string) =>
  useQuery({
    queryKey: keys.hydrations.logs(from, to),
    queryFn: () => hydrationService.getLogs(from, to),
  })
