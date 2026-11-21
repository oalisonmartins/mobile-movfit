import useWeeklySummary from "@/hooks/useWeeklySummary"
import { WeeklySummaryScreen } from "@/screens/weekly-summary"

const WeeklySummaryContainer = () => {
  const weeklySummary = useWeeklySummary()

  return <WeeklySummaryScreen {...weeklySummary} />
}

export default WeeklySummaryContainer
