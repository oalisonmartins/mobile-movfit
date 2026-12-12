import useRecipeEditor from "@/presentation/hooks/screens/use-recipe-editor"
import { RecipeEditorScreen } from "@/presentation/screens/recipe-editor"

const NewRecipeContainer = () => {
  const recipeEditor = useRecipeEditor("new")

  return <RecipeEditorScreen {...recipeEditor} />
}

export default NewRecipeContainer
