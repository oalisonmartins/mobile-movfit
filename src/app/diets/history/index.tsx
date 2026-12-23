import { useDietHistory } from "@/presentation/hooks/screens/diet"
import { DietHistoryScreen } from "@/presentation/screens/diet/diet-history"

export default function DietHistoryContainer() {
  const dietHistory = useDietHistory()
  return <DietHistoryScreen {...dietHistory} />
}
