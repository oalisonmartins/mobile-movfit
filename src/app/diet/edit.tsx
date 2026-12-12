import useDietEditor from "@/presentation/hooks/screens/use-diet-editor"
import { DietEditorScreen } from "@/presentation/screens/diet-editor"

const EditDietContainer = () => {
  const dietEditor = useDietEditor("edit")

  return <DietEditorScreen {...dietEditor} />
}

export default EditDietContainer
