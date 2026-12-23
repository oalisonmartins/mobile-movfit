import { useRecipeEditor } from "@/presentation/hooks/screens/recipes"
import { RecipeEditorScreen } from "@/presentation/screens/recipes/recipe-editor"

export default function NewRecipeContainer() {
  const recipeEditor = useRecipeEditor("new")
  return <RecipeEditorScreen {...recipeEditor} />
}
