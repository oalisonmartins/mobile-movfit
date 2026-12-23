import { useWeeklySummary } from "@/presentation/hooks/screens/dashboard"
import { WeeklySummaryScreen } from "@/presentation/screens/dashboard/weekly-summary"

export default function WeeklySummaryContainer() {
  const weeklySummary = useWeeklySummary()
  return <WeeklySummaryScreen {...weeklySummary} />
}
