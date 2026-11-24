import useAddFood from "@/hooks/screens/use-add-food"
import { AddFoodScreen } from "@/screens/add-food"

const AddFoodContainer = () => {
  const addFood = useAddFood()

  return <AddFoodScreen {...addFood} />
}

export default AddFoodContainer
