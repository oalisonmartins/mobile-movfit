import useDietDetail from "@/hooks/screens/use-diet-detail"
import { DietDetailScreen } from "@/screens/diet-detail"

const DietDetailContainer = () => {
  const dietDetail = useDietDetail()

  return <DietDetailScreen {...dietDetail} />
}

export default DietDetailContainer
