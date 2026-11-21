import useSettings from "@/hooks/useSettings"
import { SettingsScreen } from "@/screens/settings"

const SettingsContainer = () => {
  const settings = useSettings()

  return <SettingsScreen {...settings} />
}

export default SettingsContainer
