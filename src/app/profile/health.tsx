import useHealthProfileEditor from "@/hooks/useHealthProfileEditor"
import { HealthProfileScreen } from "@/screens/health-profile"

const HealthProfileContainer = () => {
  const healthProfileEditor = useHealthProfileEditor()

  return <HealthProfileScreen {...healthProfileEditor} />
}

export default HealthProfileContainer
