import useSettings from "@/hooks/screens/use-settings"
import { SettingsScreen } from "@/screens/settings"

const SettingsContainer = () => {
  const settings = useSettings()

  return <SettingsScreen {...settings} />
}

export default SettingsContainer
