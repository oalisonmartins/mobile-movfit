import useDiet from "@/hooks/useDiet"
import useRecipes from "@/hooks/useRecipes"
import { DietScreen } from "@/screens/diet"

const DietContainer = () => {
  const diet = useDiet()
  const recipes = useRecipes()

  return <DietScreen {...diet} recipes={recipes} />
}

export default DietContainer
