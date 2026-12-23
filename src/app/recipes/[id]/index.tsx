import { useRecipeDetail } from "@/presentation/hooks/screens/recipes"
import { RecipeDetailScreen } from "@/presentation/screens/recipes/recipe-detail"

export default function RecipeDetailContainer() {
  const recipeDetail = useRecipeDetail()
  return <RecipeDetailScreen {...recipeDetail} />
}
