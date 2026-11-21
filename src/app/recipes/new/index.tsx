import useRecipeEditor from "@/hooks/useRecipeEditor"
import { RecipeEditorScreen } from "@/screens/recipe-editor"

const NewRecipeContainer = () => {
  const recipeEditor = useRecipeEditor("new")

  return <RecipeEditorScreen {...recipeEditor} />
}

export default NewRecipeContainer
