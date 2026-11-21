import useDiet from "@/hooks/useDiet"
import { DietScreen } from "@/screens/diet"

const DietContainer = () => {
  const diet = useDiet()

  return <DietScreen {...diet} />
}

export default DietContainer
