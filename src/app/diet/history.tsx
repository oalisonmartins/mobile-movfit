import useDietHistory from "@/hooks/useDietHistory"
import { DietHistoryScreen } from "@/screens/diet-history"

const DietHistoryContainer = () => {
  const dietHistory = useDietHistory()

  return <DietHistoryScreen {...dietHistory} />
}

export default DietHistoryContainer
