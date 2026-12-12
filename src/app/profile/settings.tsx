import useSettings from "@/presentation/hooks/screens/use-settings"
import { SettingsScreen } from "@/presentation/screens/settings"

const SettingsContainer = () => {
  const settings = useSettings()

  return <SettingsScreen {...settings} />
}

export default SettingsContainer
