import useDietEditor from "@/hooks/screens/use-diet-editor"
import { DietEditorScreen } from "@/screens/diet-editor"

const EditDietContainer = () => {
  const dietEditor = useDietEditor("edit")

  return <DietEditorScreen {...dietEditor} />
}

export default EditDietContainer
