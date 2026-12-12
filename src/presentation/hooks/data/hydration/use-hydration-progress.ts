import { useQuery } from "@tanstack/react-query"
import { GetHydrationProgressService } from "@/infrastructure/http/services/hydration/get-hydration-progress-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useHydrationProgress = (date: string) =>
  useQuery({
    queryKey: keys.hydrations.progress(date),
    queryFn: () => new GetHydrationProgressService().execute(date),
  })
