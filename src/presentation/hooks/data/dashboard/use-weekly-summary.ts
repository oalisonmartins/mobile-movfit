import { useQuery } from "@tanstack/react-query"
import { GetWeeklySummaryService } from "@/infrastructure/http/services/dashboard/get-weekly-summary-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useWeeklySummary = (weekStart: string) =>
  useQuery({
    queryKey: keys.dashboard.weeklySummary(weekStart),
    queryFn: () => new GetWeeklySummaryService().execute(weekStart),
  })
