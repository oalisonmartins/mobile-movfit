import useDietEditor from "@/hooks/screens/use-diet-editor"
import { DietEditorScreen } from "@/screens/diet-editor"

const NewDietContainer = () => {
  const dietEditor = useDietEditor("new")

  return <DietEditorScreen {...dietEditor} />
}

export default NewDietContainer
