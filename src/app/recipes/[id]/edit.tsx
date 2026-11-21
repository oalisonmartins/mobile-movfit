import useRecipeEditor from "@/hooks/useRecipeEditor"
import { RecipeEditorScreen } from "@/screens/recipe-editor"

const EditRecipeContainer = () => {
  const recipeEditor = useRecipeEditor("edit")

  return <RecipeEditorScreen {...recipeEditor} />
}

export default EditRecipeContainer
