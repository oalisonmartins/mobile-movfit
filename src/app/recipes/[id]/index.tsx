import useRecipeDetail from "@/presentation/hooks/screens/use-recipe-detail"
import { RecipeDetailScreen } from "@/presentation/screens/recipe-detail"

const RecipeDetailContainer = () => {
  const recipeDetail = useRecipeDetail()

  return <RecipeDetailScreen {...recipeDetail} />
}

export default RecipeDetailContainer
