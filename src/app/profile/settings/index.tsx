import { useSettings } from "@/presentation/hooks/screens/profile"
import { SettingsScreen } from "@/presentation/screens/profile/settings"

export default function SettingsContainer() {
  const settings = useSettings()
  return <SettingsScreen {...settings} />
}
