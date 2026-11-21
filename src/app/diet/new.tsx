import useDietEditor from "@/hooks/useDietEditor"
import { DietEditorScreen } from "@/screens/diet-editor"

const NewDietContainer = () => {
  const dietEditor = useDietEditor("new")

  return <DietEditorScreen {...dietEditor} />
}

export default NewDietContainer
