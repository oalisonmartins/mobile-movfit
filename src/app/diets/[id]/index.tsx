import { useDietDetail } from "@/presentation/hooks/screens/diet"
import { DietDetailScreen } from "@/presentation/screens/diet/diet-detail"

export default function DietDetailContainer() {
  const dietDetail = useDietDetail()
  return <DietDetailScreen {...dietDetail} />
}
