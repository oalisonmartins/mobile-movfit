import useRecipeEditor from "@/presentation/hooks/screens/use-recipe-editor"
import { RecipeEditorScreen } from "@/presentation/screens/recipe-editor"

const EditRecipeContainer = () => {
  const recipeEditor = useRecipeEditor("edit")

  return <RecipeEditorScreen {...recipeEditor} />
}

export default EditRecipeContainer
