import { useDietEditor } from "@/presentation/hooks/screens/diet"
import { DietEditorScreen } from "@/presentation/screens/diet/diet-editor"

export default function EditDietContainer() {
  const dietEditor = useDietEditor("edit")
  return <DietEditorScreen {...dietEditor} />
}
