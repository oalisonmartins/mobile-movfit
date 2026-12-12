import useWeeklySummary from "@/presentation/hooks/screens/use-weekly-summary"
import { WeeklySummaryScreen } from "@/presentation/screens/weekly-summary"

const WeeklySummaryContainer = () => {
  const weeklySummary = useWeeklySummary()

  return <WeeklySummaryScreen {...weeklySummary} />
}

export default WeeklySummaryContainer
