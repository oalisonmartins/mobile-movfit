import useDietHistory from "@/hooks/screens/use-diet-history"
import { DietHistoryScreen } from "@/screens/diet-history"

const DietHistoryContainer = () => {
  const dietHistory = useDietHistory()

  return <DietHistoryScreen {...dietHistory} />
}

export default DietHistoryContainer
