import useAddFood from "@/hooks/useAddFood"
import { AddFoodScreen } from "@/screens/add-food"

const AddFoodContainer = () => {
  const addFood = useAddFood()

  return <AddFoodScreen {...addFood} />
}

export default AddFoodContainer
