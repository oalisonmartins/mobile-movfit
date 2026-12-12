import useAddFood from "@/presentation/hooks/screens/use-add-food"
import { AddFoodScreen } from "@/presentation/screens/add-food"

const AddFoodContainer = () => {
  const addFood = useAddFood()

  return <AddFoodScreen {...addFood} />
}

export default AddFoodContainer
