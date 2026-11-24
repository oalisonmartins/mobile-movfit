import usePreferenceEditor from "@/hooks/screens/use-preference-editor"
import { PreferenceEditorScreen } from "@/screens/preference-editor"

const PreferenceEditorContainer = () => {
  const preferenceEditor = usePreferenceEditor()

  return <PreferenceEditorScreen {...preferenceEditor} />
}

export default PreferenceEditorContainer
