import useHealthProfileEditor from "@/hooks/screens/use-health-profile-editor"
import { HealthProfileScreen } from "@/screens/health-profile"

const HealthProfileContainer = () => {
  const healthProfileEditor = useHealthProfileEditor()

  return <HealthProfileScreen {...healthProfileEditor} />
}

export default HealthProfileContainer
