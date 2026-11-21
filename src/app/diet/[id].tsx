import useDietDetail from "@/hooks/useDietDetail"
import { DietDetailScreen } from "@/screens/diet-detail"

const DietDetailContainer = () => {
  const dietDetail = useDietDetail()

  return <DietDetailScreen {...dietDetail} />
}

export default DietDetailContainer
