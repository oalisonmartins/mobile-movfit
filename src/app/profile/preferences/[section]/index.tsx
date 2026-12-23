import { usePreferenceEditor } from "@/presentation/hooks/screens/profile"
import { PreferenceEditorScreen } from "@/presentation/screens/profile/preference-editor"

export default function PreferenceEditorContainer() {
  const preferenceEditor = usePreferenceEditor()
  return <PreferenceEditorScreen {...preferenceEditor} />
}
