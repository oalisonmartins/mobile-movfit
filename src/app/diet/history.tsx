import useDietHistory from "@/presentation/hooks/screens/use-diet-history"
import { DietHistoryScreen } from "@/presentation/screens/diet-history"

const DietHistoryContainer = () => {
  const dietHistory = useDietHistory()

  return <DietHistoryScreen {...dietHistory} />
}

export default DietHistoryContainer
