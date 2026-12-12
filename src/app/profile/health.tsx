import useHealthProfileEditor from "@/presentation/hooks/screens/use-health-profile-editor"
import { HealthProfileScreen } from "@/presentation/screens/health-profile"

const HealthProfileContainer = () => {
  const healthProfileEditor = useHealthProfileEditor()

  return <HealthProfileScreen {...healthProfileEditor} />
}

export default HealthProfileContainer
