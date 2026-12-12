import usePreferencesOverview from "@/presentation/hooks/screens/use-preferences-overview"
import { PreferencesScreen } from "@/presentation/screens/preferences"

const PreferencesContainer = () => {
  const preferencesOverview = usePreferencesOverview()

  return <PreferencesScreen {...preferencesOverview} />
}

export default PreferencesContainer
