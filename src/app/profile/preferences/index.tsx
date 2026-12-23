import { usePreferencesOverview } from "@/presentation/hooks/screens/profile"
import { PreferencesScreen } from "@/presentation/screens/profile/preferences"

export default function PreferencesContainer() {
  const preferencesOverview = usePreferencesOverview()
  return <PreferencesScreen {...preferencesOverview} />
}
