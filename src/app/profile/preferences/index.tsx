import usePreferencesOverview from "@/hooks/screens/use-preferences-overview"
import { PreferencesScreen } from "@/screens/preferences"

const PreferencesContainer = () => {
  const preferencesOverview = usePreferencesOverview()

  return <PreferencesScreen {...preferencesOverview} />
}

export default PreferencesContainer
