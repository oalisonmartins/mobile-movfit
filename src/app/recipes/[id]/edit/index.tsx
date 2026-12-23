import { useRecipeEditor } from "@/presentation/hooks/screens/recipes"
import { RecipeEditorScreen } from "@/presentation/screens/recipes/recipe-editor"

export default function EditRecipeContainer() {
  const recipeEditor = useRecipeEditor("edit")
  return <RecipeEditorScreen {...recipeEditor} />
}
