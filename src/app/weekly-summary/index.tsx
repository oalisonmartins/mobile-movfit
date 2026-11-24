import useWeeklySummary from "@/hooks/screens/use-weekly-summary"
import { WeeklySummaryScreen } from "@/screens/weekly-summary"

const WeeklySummaryContainer = () => {
  const weeklySummary = useWeeklySummary()

  return <WeeklySummaryScreen {...weeklySummary} />
}

export default WeeklySummaryContainer
