import { useDietEditor } from "@/presentation/hooks/screens/diet"
import { DietEditorScreen } from "@/presentation/screens/diet/diet-editor"

export default function NewDietContainer() {
  const dietEditor = useDietEditor("new")
  return <DietEditorScreen {...dietEditor} />
}
