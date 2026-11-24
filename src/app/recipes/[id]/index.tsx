import useRecipeDetail from "@/hooks/screens/use-recipe-detail"
import { RecipeDetailScreen } from "@/screens/recipe-detail"

const RecipeDetailContainer = () => {
  const recipeDetail = useRecipeDetail()

  return <RecipeDetailScreen {...recipeDetail} />
}

export default RecipeDetailContainer
