import useRecipeEditor from "@/hooks/screens/use-recipe-editor"
import { RecipeEditorScreen } from "@/screens/recipe-editor"

const EditRecipeContainer = () => {
  const recipeEditor = useRecipeEditor("edit")

  return <RecipeEditorScreen {...recipeEditor} />
}

export default EditRecipeContainer
