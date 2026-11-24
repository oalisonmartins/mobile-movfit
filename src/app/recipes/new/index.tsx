import useRecipeEditor from "@/hooks/screens/use-recipe-editor"
import { RecipeEditorScreen } from "@/screens/recipe-editor"

const NewRecipeContainer = () => {
  const recipeEditor = useRecipeEditor("new")

  return <RecipeEditorScreen {...recipeEditor} />
}

export default NewRecipeContainer
