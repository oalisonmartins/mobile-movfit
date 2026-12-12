import usePreferenceEditor from "@/presentation/hooks/screens/use-preference-editor"
import { PreferenceEditorScreen } from "@/presentation/screens/preference-editor"

const PreferenceEditorContainer = () => {
  const preferenceEditor = usePreferenceEditor()

  return <PreferenceEditorScreen {...preferenceEditor} />
}

export default PreferenceEditorContainer
