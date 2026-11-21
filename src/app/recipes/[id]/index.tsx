import useRecipeDetail from "@/hooks/useRecipeDetail"
import { RecipeDetailScreen } from "@/screens/recipe-detail"

const RecipeDetailContainer = () => {
  const recipeDetail = useRecipeDetail()

  return <RecipeDetailScreen {...recipeDetail} />
}

export default RecipeDetailContainer
