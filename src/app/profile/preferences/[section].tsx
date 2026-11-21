import usePreferenceEditor from "@/hooks/usePreferenceEditor"
import { PreferenceEditorScreen } from "@/screens/preference-editor"

const PreferenceEditorContainer = () => {
  const preferenceEditor = usePreferenceEditor()

  return <PreferenceEditorScreen {...preferenceEditor} />
}

export default PreferenceEditorContainer
