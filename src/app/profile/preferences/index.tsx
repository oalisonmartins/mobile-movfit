import usePreferencesOverview from "@/hooks/usePreferencesOverview"
import { PreferencesScreen } from "@/screens/preferences"

const PreferencesContainer = () => {
  const preferencesOverview = usePreferencesOverview()

  return <PreferencesScreen {...preferencesOverview} />
}

export default PreferencesContainer
