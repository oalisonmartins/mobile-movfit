import { useAddFood } from "@/presentation/hooks/screens/diet"
import { AddFoodScreen } from "@/presentation/screens/diet/add-food"

export default function AddFoodContainer() {
  const addFood = useAddFood()
  return <AddFoodScreen {...addFood} />
}
