import { useQuery } from "@tanstack/react-query"
import { dashboardController } from "@/application/controllers/dashboard-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetWeeklySummary(weekStart: string) {
  return useQuery({
    queryKey: keys.dashboard.weeklySummary(weekStart),
    queryFn: () => {
      return dashboardController.getWeeklySummary(weekStart)
    },
  })
}
