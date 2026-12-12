import { useQuery } from "@tanstack/react-query"
import { GetHydrationLogsService } from "@/infrastructure/http/services/hydration/get-hydration-logs-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useHydrationLogs = (from: string, to: string) =>
  useQuery({
    queryKey: keys.hydrations.logs(from, to),
    queryFn: () => new GetHydrationLogsService().execute({ from, to }),
  })
