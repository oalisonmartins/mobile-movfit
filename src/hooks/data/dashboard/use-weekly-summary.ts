import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { dashboardService } from "@/services/dashboard-service"

export const useWeeklySummary = (weekStart: string) =>
  useQuery({
    queryKey: keys.dashboard.weeklySummary(weekStart),
    queryFn: () => dashboardService.getWeeklySummary(weekStart),
  })
