import useDietDetail from "@/presentation/hooks/screens/use-diet-detail"
import { DietDetailScreen } from "@/presentation/screens/diet-detail"

const DietDetailContainer = () => {
  const dietDetail = useDietDetail()

  return <DietDetailScreen {...dietDetail} />
}

export default DietDetailContainer
