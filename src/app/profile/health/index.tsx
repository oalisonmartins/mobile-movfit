import { useHealthProfileEditor } from "@/presentation/hooks/screens/profile"
import { HealthProfileScreen } from "@/presentation/screens/profile/health-profile"

export default function HealthProfileContainer() {
  const healthProfileEditor = useHealthProfileEditor()
  return <HealthProfileScreen {...healthProfileEditor} />
}
