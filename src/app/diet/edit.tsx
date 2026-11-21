import useDietEditor from "@/hooks/useDietEditor"
import { DietEditorScreen } from "@/screens/diet-editor"

const EditDietContainer = () => {
  const dietEditor = useDietEditor("edit")

  return <DietEditorScreen {...dietEditor} />
}

export default EditDietContainer
