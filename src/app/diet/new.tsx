import useDietEditor from "@/presentation/hooks/screens/use-diet-editor"
import { DietEditorScreen } from "@/presentation/screens/diet-editor"

const NewDietContainer = () => {
  const dietEditor = useDietEditor("new")

  return <DietEditorScreen {...dietEditor} />
}

export default NewDietContainer
